
import { useState } from "react";
import {
  House, Compass, MessageCircle, Users,
  Sparkles, Plus, Heart, MessageSquare,
  Search, Bell, UserRound, Image, Menu
} from "lucide-react";

const initialPosts = [
  {
    id: 1,
    name: "Luna Martins",
    username: "@lunam",
    time: "2 h",
    text: "Às vezes, as melhores ideias surgem quando a gente desacelera. ✨",
    likes: 24,
    comments: 5
  },
  {
    id: 2,
    name: "Pedro Costa",
    username: "@pedroc",
    time: "4 h",
    text: "Se você pudesse criar qualquer coisa hoje, o que seria?",
    likes: 18,
    comments: 9
  }
];

const navigation = [
  { label: "Início", icon: House },
  { label: "Explorar", icon: Compass },
  { label: "Mensagens", icon: MessageCircle },
  { label: "Comunidades", icon: Users },
  { label: "ELOI AI", icon: Sparkles }
];

export default function App() {
  const [posts, setPosts] = useState(initialPosts);
  const [text, setText] = useState("");
  const [liked, setLiked] = useState([]);
  const [active, setActive] = useState("Início");

  function publishPost() {
    if (!text.trim()) return;

    setPosts([
      {
        id: Date.now(),
        name: "Você",
        username: "@voce",
        time: "agora",
        text: text.trim(),
        likes: 0,
        comments: 0
      },
      ...posts
    ]);
    setText("");
    setActive("Início");
  }

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <a className="brand" href="#" onClick={() => setActive("Início")}>
          <span className="brand-mark">e.</span>
          <span>ELOI</span>
        </a>

        <div className="sidebar-label">SEU ESPAÇO</div>

        <nav className="navigation">
          {navigation.map(({ label, icon: Icon }) => (
            <button
              key={label}
              className={`nav-item ${active === label ? "active" : ""}`}
              onClick={() => setActive(label)}
            >
              <Icon size={20} strokeWidth={1.8} />
              <span>{label}</span>
              {label === "ELOI AI" && <span className="new-tag">AI</span>}
            </button>
          ))}
        </nav>

        <div className="sidebar-bottom">
          <div className="profile-avatar">V</div>
          <div className="profile-info">
            <strong>Visitante</strong>
            <span>@visitante</span>
          </div>
          <Menu size={18} />
        </div>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <div className="mobile-brand">
            <span className="brand-mark">e.</span>
            ELOI
          </div>
          <div className="search-box">
            <Search size={18} />
            <input placeholder="Buscar na ELOI" />
          </div>
          <button className="icon-button" aria-label="Notificações">
            <Bell size={20} />
          </button>
        </header>

        <div className="content-grid">
          <section className="feed-column">
            <div className="welcome">
              <span className="eyebrow">SEU MUNDO, SUAS CONEXÕES</span>
              <h1>O que está acontecendo?</h1>
              <p>Uma ideia sua pode inspirar alguém hoje.</p>
            </div>

            {active === "Início" ? (
              <>
                <section className="composer card">
                  <div className="composer-top">
                    <div className="profile-avatar">V</div>
                    <textarea
                      value={text}
                      onChange={(e) => setText(e.target.value)}
                      placeholder="Compartilhe uma ideia..."
                      rows={3}
                    />
                  </div>
                  <div className="composer-bottom">
                    <span className="composer-hint">
                      <Image size={17} /> Sua voz importa.
                    </span>
                    <button
                      className="primary-button"
                      onClick={publishPost}
                      disabled={!text.trim()}
                    >
                      <Plus size={17} /> Publicar
                    </button>
                  </div>
                </section>

                <div className="feed-heading">
                  <h2>Seu feed</h2>
                  <span>Mais recentes</span>
                </div>

                {posts.map((post) => (
                  <article className="post-card card" key={post.id}>
                    <div className="post-header">
                      <div className="profile-avatar">
                        {post.name.charAt(0)}
                      </div>
                      <div className="post-author">
                        <strong>{post.name}</strong>
                        <span>{post.username} · {post.time}</span>
                      </div>
                      <button className="more-button" aria-label="Mais opções">
                        ···
                      </button>
                    </div>
                    <p className="post-text">{post.text}</p>
                    <div className="post-actions">
                      <button
                        className={liked.includes(post.id) ? "liked" : ""}
                        onClick={() => setLiked((old) =>
                          old.includes(post.id)
                            ? old.filter((id) => id !== post.id)
                            : [...old, post.id]
                        )}
                      >
                        <Heart size={18} fill={liked.includes(post.id) ? "currentColor" : "none"} />
                        {post.likes + (liked.includes(post.id) ? 1 : 0)}
                      </button>
                      <button>
                        <MessageSquare size={18} /> {post.comments}
                      </button>
                    </div>
                  </article>
                ))}
              </>
            ) : (
              <section className="empty-section card">
                {(() => {
                  const item = navigation.find((n) => n.label === active);
                  const Icon = item.icon;
                  return (
                    <>
                      <Icon size={34} strokeWidth={1.4} />
                      <h2>{active}</h2>
                      <p>
                        Esta área será implementada na próxima etapa
                        do desenvolvimento da ELOI.
                      </p>
                      <button className="primary-button" onClick={() => setActive("Início")}>
                        Voltar ao feed
                      </button>
                    </>
                  );
                })()}
              </section>
            )}
          </section>

          <aside className="right-column">
            <section className="card side-card">
              <span className="eyebrow">DESCUBRA</span>
              <h3>Novas conexões</h3>
              <p>Um espaço para ideias, pessoas e comunidades.</p>
              <div className="suggestion">
                <div className="suggestion-avatar">C</div>
                <div><strong>Criatividade</strong><span>Comunidade</span></div>
                <Plus size={18} />
              </div>
              <div className="suggestion">
                <div className="suggestion-avatar soft">T</div>
                <div><strong>Tecnologia</strong><span>Comunidade</span></div>
                <Plus size={18} />
              </div>
            </section>

            <section className="ai-card">
              <div className="ai-icon"><Sparkles size={21} /></div>
              <span className="eyebrow">CONHEÇA</span>
              <h3>ELOI AI</h3>
              <p>Ideias melhores começam com boas perguntas.</p>
              <button onClick={() => setActive("ELOI AI")}>
                Explorar IA <span>↗</span>
              </button>
            </section>

            <footer className="footer-note">
              <span>Sobre</span><span>Privacidade</span><span>Comunidade</span>
              <p>© 2026 ELOI Social</p>
            </footer>
          </aside>
        </div>
      </main>

      <nav className="mobile-nav">
        {navigation.filter((n) =>
          ["Início", "Explorar", "Mensagens", "Comunidades"].includes(n.label)
        ).map(({ label, icon: Icon }) => (
          <button
            key={label}
            className={active === label ? "active" : ""}
            onClick={() => setActive(label)}
            aria-label={label}
          >
            <Icon size={21} />
          </button>
        ))}
      </nav>
    </div>
  );
}
