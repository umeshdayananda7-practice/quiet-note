import { motion } from "framer-motion";
import { useState } from "react";

export default function App() {
  const [showSurprise, setShowSurprise] = useState(false);

  const openInstagram = () => {
    const username = "umesh_the_juggernaut";
    const appLink = `instagram://user?username=${username}`;
    const webLink = `https://www.instagram.com/${username}/`;

    window.location.href = appLink;
    setTimeout(() => {
      window.location.href = webLink;
    }, 800);
  };

  return (
    <div style={styles.page}>
      <div style={styles.cornerNote}>✏️ a small note</div>

      <main style={styles.container}>
        {/* OPENING */}
        <p style={{ ...styles.text, ...styles.highlightYellow }}>
          Some things are never said at the right time…
        </p>

        {/* STORY */}
        <div style={styles.section}>
          <p style={styles.text}>So I chose to say this the way I know best.</p>
          <p style={{ ...styles.text, ...styles.highlightBlue }}>
            Not with words alone —
          </p>
          <p style={{ ...styles.text, ...styles.highlightPink }}>
            but by building it.
          </p>
        </div>

        {/* NOTES */}
        <div style={styles.section}>
          <Note title="Back then">
            You were my crush during our tuition days.
          </Note>
          <Note title="Silence">
            I stayed quiet for years — not out of fear, but out of respect.
          </Note>
          <Note title="Respect">
            I knew you had dreams to chase, and I didn’t want to be a distraction.
          </Note>
        </div>

        {/* FRIEND REQUEST */}
        <div style={styles.section}>
          <motion.div style={styles.friendNote}>
            <p style={styles.text}>I just wanted to be friends with you.</p>
            <p style={styles.text}>Nothing more. No expectations.</p>

            <p style={styles.insta}>
              📸 Instagram:{" "}
              <span
                style={{ ...styles.instaLink, cursor: "pointer" }}
                onClick={openInstagram}
              >
                instagram.com/umesh_the_juggernaut
              </span>
            </p>
          </motion.div>
        </div>

        {/* SURPRISE */}
        <div style={styles.section}>
          {!showSurprise ? (
            <>
              <motion.div
                style={styles.arrowWrapper}
                animate={{ y: [0, -6, 0] }}
                transition={{ repeat: Infinity, duration: 1.6 }}
              >
                <span style={styles.arrow}>↘</span>
                <span style={styles.arrowText}>a small surprise</span>
              </motion.div>

              <motion.button
                style={styles.surpriseBtn}
                whileTap={{ scale: 0.95 }}
                onClick={() => setShowSurprise(true)}
              >
                🎁 Click for a small surprise
              </motion.button>
            </>
          ) : (
            <SurpriseReveal />
          )}
        </div>

        <p style={styles.footer}>Thank you for reading 🤍</p>
      </main>
    </div>
  );
}

/* ---------- SURPRISE REVEAL ---------- */

function SurpriseReveal() {
  return (
    <motion.div style={styles.revealWrapper}>
      {/* Pencil border */}
      <motion.div
        style={styles.pencilFrame}
        initial={{ strokeDashoffset: 400 }}
        animate={{ strokeDashoffset: 0 }}
        transition={{ duration: 1.2 }}
      />

      {/* Image reveal */}
      <motion.img
        src="/surprise.jpeg"
        alt="Surprise"
        style={styles.surpriseImg}
        initial={{ opacity: 0, filter: "blur(14px)" }}
        animate={{ opacity: 1, filter: "blur(0px)" }}
        transition={{ duration: 1.6, delay: 0.8 }}
      />
    </motion.div>
  );
}

/* ---------- COMPONENT ---------- */

function Note({ title, children }) {
  return (
    <motion.div style={styles.note} whileHover={{ scale: 1.02 }}>
      <h3 style={styles.noteTitle}>{title}</h3>
      <p style={styles.noteText}>{children}</p>
    </motion.div>
  );
}

/* ---------- STYLES ---------- */

const styles = {
  page: {
    minHeight: "100vh",
    backgroundColor: "#fbf8f3",
    fontFamily: "'Caveat', cursive",
    padding: "20px",
    backgroundImage:
      "radial-gradient(rgba(0,0,0,0.04) 1px, transparent 1px)",
    backgroundSize: "4px 4px",
  },

  cornerNote: {
    position: "fixed",
    top: "10px",
    right: "14px",
    fontSize: "12px",
    opacity: 0.6,
  },

  container: {
    maxWidth: "720px",
    margin: "0 auto",
    textAlign: "center",
    display: "flex",
    flexDirection: "column",
    gap: "48px",
  },

  section: {
    display: "flex",
    flexDirection: "column",
    gap: "16px",
    alignItems: "center",
  },

  text: {
    fontSize: "20px",
    lineHeight: "1.6",
  },

  highlightYellow: {
    background: "linear-gradient(transparent 60%, #fde68a 60%)",
    padding: "0 6px",
  },
  highlightBlue: {
    background: "linear-gradient(transparent 60%, #bfdbfe 60%)",
    padding: "0 6px",
  },
  highlightPink: {
    background: "linear-gradient(transparent 60%, #fbcfe8 60%)",
    padding: "0 6px",
  },

  note: {
    width: "100%",
    backgroundColor: "#fffefb",
    border: "2px solid rgba(0,0,0,0.35)",
    borderRadius: "14px 18px 12px 20px",
    padding: "16px",
    textAlign: "left",
    boxShadow: "3px 4px 0 rgba(0,0,0,0.12)",
  },

  noteTitle: {
    fontSize: "18px",
    textDecoration: "underline",
    marginBottom: "6px",
  },

  noteText: {
    fontSize: "18px",
  },

  friendNote: {
    width: "100%",
    backgroundColor: "#fffdf8",
    border: "2px dashed rgba(0,0,0,0.3)",
    borderRadius: "16px",
    padding: "20px",
  },

  insta: {
    marginTop: "12px",
    fontSize: "18px",
  },

  instaLink: {
    fontWeight: "600",
    textDecoration: "underline",
    color: "#1f2937",
  },

  arrowWrapper: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    opacity: 0.8,
  },

  arrow: {
    fontSize: "34px",
    transform: "rotate(20deg)",
  },

  arrowText: {
    fontSize: "14px",
    marginTop: "-6px",
  },

  surpriseBtn: {
    border: "2px solid rgba(0,0,0,0.35)",
    borderRadius: "14px",
    padding: "12px 18px",
    background: "#fffefb",
    fontSize: "18px",
    cursor: "pointer",
    boxShadow: "3px 4px 0 rgba(0,0,0,0.12)",
  },

  revealWrapper: {
    position: "relative",
    width: "280px",
    maxWidth: "90%",
  },

  pencilFrame: {
    position: "absolute",
    inset: 0,
    border: "2px solid rgba(0,0,0,0.4)",
    borderRadius: "14px",
    zIndex: 1,
  },

  surpriseImg: {
    width: "100%",
    borderRadius: "14px",
    boxShadow: "4px 6px 0 rgba(0,0,0,0.15)",
  },

  footer: {
    fontSize: "14px",
    opacity: 0.7,
    marginTop: "20px",
  },
};
