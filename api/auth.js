export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const { mode, username, identifier, passwordHash } = req.body || {};
  const owner = process.env.GH_OWNER;
  const repo = process.env.GH_REPO;
  const branch = process.env.GH_BRANCH || "main";
  const filePath = process.env.GH_PATH || "data/users.json";
  const token = process.env.GH_TOKEN;

  if (!owner || !repo || !token) {
    return res.status(500).json({ error: "Environment GitHub belum lengkap di Vercel" });
  }

  const apiUrl = `https://api.github.com/repos/${owner}/${repo}/contents/${filePath}?ref=${branch}`;
  const getRes = await fetch(apiUrl, {
    headers: {
      Authorization: `Bearer ${token}`,
      Accept: "application/vnd.github+json"
    }
  });

  let sha = null;
  let users = [];

  if (getRes.ok) {
    const fileData = await getRes.json();
    sha = fileData.sha;
    users = JSON.parse(Buffer.from(fileData.content, "base64").toString("utf8") || "[]");
  } else if (getRes.status !== 404) {
    return res.status(502).json({ error: "Gagal membaca database GitHub" });
  }

  if (mode === "login") {
    const key = (identifier || "").trim().toLowerCase();
    if (!key || !passwordHash) {
      return res.status(400).json({ error: "Username/email dan kata sandi wajib diisi" });
    }

    const found = users.find(
      (u) =>
        (u.email.toLowerCase() === key || u.username.toLowerCase() === key) &&
        u.passwordHash === passwordHash
    );

    if (!found) {
      return res.status(401).json({ error: "Akun tidak ditemukan atau kata sandi salah" });
    }

    return res.status(200).json({
      user: {
        username: found.username,
        email: found.email,
        role: found.role
      }
    });
  }

  if (mode === "register") {
    const cleanUser = (username || "").trim().toLowerCase();
    const cleanEmail = (identifier || "").trim().toLowerCase();

    if (!cleanUser || !cleanEmail || !cleanEmail.includes("@") || !passwordHash) {
      return res.status(400).json({ error: "Lengkapi username, email valid, dan kata sandi" });
    }

    const duplicate = users.some(
      (u) => u.email.toLowerCase() === cleanEmail || u.username.toLowerCase() === cleanUser
    );
    if (duplicate) {
      return res.status(409).json({ error: "Username atau email sudah terdaftar" });
    }

    const newUser = {
      username: cleanUser,
      email: cleanEmail,
      passwordHash,
      role: "member",
      createdAt: new Date().toISOString()
    };

    users.push(newUser);

    const putRes = await fetch(`https://api.github.com/repos/${owner}/${repo}/contents/${filePath}`, {
      method: "PUT",
      headers: {
        Authorization: `Bearer ${token}`,
        Accept: "application/vnd.github+json",
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        message: `chore(auth): register ${cleanUser}`,
        content: Buffer.from(JSON.stringify(users, null, 2)).toString("base64"),
        branch,
        ...(sha ? { sha } : {})
      })
    });

    if (!putRes.ok) {
      return res.status(500).json({ error: "Gagal menyimpan akun ke GitHub" });
    }

    return res.status(201).json({
      user: {
        username: newUser.username,
        email: newUser.email,
        role: newUser.role
      }
    });
  }

  return res.status(400).json({ error: "Mode tidak valid" });
}

