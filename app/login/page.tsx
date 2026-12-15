"use client";

import { useState } from "react";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const router = useRouter();

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    setBusy(true);

    try {
      const res = await signIn("credentials", {
        username,
        password,
        redirect: false,
      });

      if (res?.error) {
        setError("ユーザー名またはパスワードが正しくありません");
      } else {
        router.push("/");
        router.refresh();
      }
    } finally {
      setBusy(false);
    }
  }

  return (
    <main className="login-shell">
      <div className="login-card">
        <header className="login-header">
          <h1>テストユーザー:</h1>
        </header>
        <div className="testuser-field">
          <ul style={{ listStyleType: "square" }}>
          <li>test123</li>
          <li>test1234</li>
          <li>test12345</li>
          <li>test123456</li>
          </ul>
          <ul style={{ listStyleType: "square" }}>
          <li>test1234567</li>
          <li>test12345678</li>
          <li>test123456789</li>
          <li>test1234567890</li>
          </ul>
        </div>
        <header className="login-header">
          <p>ユーザー名とパスワードは同じです</p>
        </header>
        <img src="/AssetEmoji.png" width={48} height={48}/>
      </div>
      <form className="login-card" onSubmit={handleSubmit}>
        <header className="login-header">
          <h1>ログイン</h1>
          <p>アカウント情報を入力してください</p>
        </header>

        <div className="login-field">
          <label htmlFor="username">ユーザー名</label>
          <input
            id="username"
            name="username"
            type="text"
            autoComplete="username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
          />
        </div>

        <div className="login-field">
          <label htmlFor="password">パスワード</label>
          <input
            id="password"
            name="password"
            type="password"
            autoComplete="current-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>

        {error && (
          <p className="login-error" role="alert">
            {error}
          </p>
        )}

        <button className="login-submit" type="submit" disabled={busy}>
          {busy ? "確認中…" : "ログイン"}
        </button>
      </form>
    </main>
  );
}