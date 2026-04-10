import React, { useContext, useState, useRef, useCallback } from "react";
import "./Compose.css";
import { motion } from "framer-motion";
import leftArrow from "../../assets/left-arrow.png";
import { AppContext } from "../../Context/Context";
import ReactQuill from "react-quill-new";
import "react-quill-new/dist/quill.snow.css";
import DOMPurify from "dompurify";




const FILE_ICONS = {
  pdf: "📄",
  doc: "📝", docx: "📝",
  xls: "📊", xlsx: "📊",
  ppt: "📋", pptx: "📋",
  txt: "📃",
  mp4: "🎬", mov: "🎬", avi: "🎬", mkv: "🎬", webm: "🎬",
};

function getIcon(filename) {
  const ext = filename.split(".").pop().toLowerCase();
  return FILE_ICONS[ext] || "📎";
}

function formatSize(bytes) {
  if (bytes < 1024) return bytes + " B";
  if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + " KB";
  return (bytes / (1024 * 1024)).toFixed(1) + " MB";
}

const Compose = () => {
  const { user,api } = useContext(AppContext);

  const quillRef = useRef(null);

  const [subject, setSubject] = useState("");
  const [content, setContent] = useState("");
  const [scheduleTime, setScheduleTime] = useState("");
  const [emails, setEmails] = useState([]);
  const [input, setInput] = useState("");
  const [attachments, setAttachments] = useState([]);
  const [uploading, setUploading] = useState(false);
  const [fileUpload,setFileUpload] = useState (false)
  const [uploadError, setUploadError] = useState("");

  const styles = {
    container: {
      display: "flex",
      flexWrap: "wrap",
      borderBottom: "1px solid #ccc",
      padding: "2px",
      minHeight: "50px",
      width: "100%",
    },
    chip: {
      display: "flex",
      alignItems: "center",
      padding: "6px 10px",
      backgroundColor: "#e0e0e0",
      borderRadius: "20px",
      margin: "5px",
      fontSize: "14px",
      width: "fit-content",
      height: "17",
    },
    close: {
      marginLeft: "8px",
      cursor: "pointer",
      fontWeight: "bold",
    },
    input: {
      border: "none",
      outline: "none",
      flex: 1,
      minWidth: "150px",
    },
  };

  const validateEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && input.trim() !== "") {
      e.preventDefault();
      if (!validateEmail(input)) {
        alert("Invalid email address");
        return;
      }
      if (!emails.includes(input)) setEmails([...emails, input]);
      setInput("");
    }
    if (e.key === "Backspace" && input === "") {
      setEmails(emails.slice(0, -1));
    }
  };

  const removeEmail = (emailToRemove) => {
    setEmails(emails.filter((email) => email !== emailToRemove));
  };

  // ── Upload helper ──────────────────────────────────────────────
  const uploadFile = async (file) => {
    const formData = new FormData();
    formData.append("file", file);
    const res = await fetch(`${api}/files/upload`, { method: "POST", body: formData });
    if (!res.ok) {
      const err = await res.json();
      throw new Error(err.error || "Upload failed");
    }
    return res.json();
  };

  // ── Image handler (inline in Quill) ───────────────────────────
  const imageHandler = useCallback(() => {
    const input = document.createElement("input");
    input.type = "file";
    input.accept = "image/*";
    input.click();

    input.onchange = async () => {
      const file = input.files[0];
      if (!file) return;
      setUploading(true);
      setUploadError("");
      try {
        const data = await uploadFile(file);
        const quill = quillRef.current.getEditor();
        const range = quill.getSelection(true);
        quill.insertEmbed(range.index, "image", data.url);
        quill.setSelection(range.index + 1);
      } catch (err) {
        setUploadError(err.message);
      } finally {
        setUploading(false);
      }
    };
  }, []);

  // ── Attachment handler (docs + videos) ────────────────────────
  const attachmentHandler = () => {
    const input = document.createElement("input");
    input.type = "file";
    input.accept =
      ".pdf,.doc,.docx,.xls,.xlsx,.ppt,.pptx,.txt,video/mp4,video/mov,video/avi,video/mkv,video/webm";
    input.click();

    input.onchange = async () => {
      const file = input.files[0];
      if (!file) return;
      setFileUpload(true);
      setUploadError("");
      try {
        const data = await uploadFile(file);
        setAttachments((prev) => [...prev, data]);
      } catch (err) {
        setUploadError(err.message);
      } finally {
        setFileUpload(false);
      }
    };
  };

  const removeAttachment = (public_id) => {
    setAttachments((prev) => prev.filter((a) => a.public_id !== public_id));
  };

  // ── Quill modules ─────────────────────────────────────────────
  const modules = {
    toolbar: {
      container: [
        [{ header: [1, 2, false] }],
        ["bold", "italic", "underline"],
        [{ list: "ordered" }, { list: "bullet" }],
        ["link", "image"],
        ["clean"],
      ],
      handlers: {
        image: imageHandler,
      },
    },
  };

  // ── Submit ────────────────────────────────────────────────────
  const handleSubmit = (e) => {
    e.preventDefault();
    const cleanContent = DOMPurify.sanitize(content);

    const emailData = {
      from: user.email,
      to: emails,
      subject,
      content: cleanContent,
      attachments,
      scheduleTime,
    };

    console.log(emailData);
    // POST emailData to your emails API here
  };

  return (
    <div className="compose-section">
      <nav>
        <div className="flex">
          <img src={leftArrow} alt="" className="back" />
          <h3>Compose New Email</h3>
        </div>
        <div className="send-later">
          <svg
            className="w-6 h-6 text-gray-800 dark:text-white"
            aria-hidden="true"
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            fill="none"
            viewBox="0 0 24 24"
          >
            <path
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M13.213 9.787a3.391 3.391 0 0 0-4.795 0l-3.425 3.426a3.39 3.39 0 0 0 4.795 4.794l.321-.304m-.321-4.49a3.39 3.39 0 0 0 4.795 0l3.424-3.426a3.39 3.39 0 0 0-4.794-4.795l-1.028.961"
            />
          </svg>
          <svg
            className="w-6 h-6 text-gray-800 dark:text-white"
            aria-hidden="true"
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            fill="none"
            viewBox="0 0 24 24"
          >
            <path
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M12 8v4l3 3m6-3a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"
            />
          </svg>
          <motion.button
            whileTap={{ scale: 0.95 }}
            whileHover={{ backgroundColor: "#63a763", border: "white", color: "white" }}
            transition={{ duration: 0.3, ease: "easeIn", stiffness: 5 }}
            className="compose"
            style={{ width: "100px" }}
            type="button"
          >
            send later
          </motion.button>
        </div>
      </nav>

      <form className="compose-email" onSubmit={handleSubmit}>
        {/* From */}
        <div className="from">
          <span className="from-span">From :</span>{" "}
          <span className="from-email">{user.email}</span>
        </div>

        {/* To */}
        <div style={{ display: "flex" }} className="subject">
          <span style={{ display: "flex" }}>To</span> :
          <div style={styles.container}>
            {emails.map((email, index) => (
              <div key={index} style={styles.chip}>
                {email}
                <span style={styles.close} onClick={() => removeEmail(email)}>×</span>
              </div>
            ))}
            <input
              type="text"
              placeholder="Type email and press Enter"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              style={styles.input}
            />
          </div>
        </div>

        {/* Subject */}
        <div style={{ display: "flex" }} className="subject">
          <span className="from-span">Subject</span> :
          <div className="form-input">
            <input
              type="text"
              onChange={(e) => setSubject(e.target.value)}
              className="input-subject"
            />
          </div>
        </div>

        {/* Quill editor */}
        <ReactQuill
          ref={quillRef}
          theme="snow"
          value={content}
          onChange={setContent}
          modules={modules}
          style={{ height: "350px", marginBottom: "20px" }}
        />

        {/* Attach button */}
        <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 12 }}>
          <motion.button
            type="button"
            onClick={attachmentHandler}
            disabled={uploading}
            whileTap={{ scale: 0.95 }}
            whileHover={{ backgroundColor: "#f0f0f0" }}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 6,
              padding: "6px 14px",
              border: "1px solid #ccc",
              borderRadius: 6,
              background: "white",
              cursor: uploading ? "not-allowed" : "pointer",
              fontSize: 14,
            }}
          >
            📎 {uploading ? "Uploading..." : "Attach file"}
          </motion.button>
          {uploadError && (
            <span style={{ color: "red", fontSize: 13 }}>{uploadError}</span>
          )}
        </div>

        {/* Attachments list */}
        {attachments.length > 0 && (
          <div style={{ display: "flex", flexDirection: "column", gap: 8, marginBottom: 16 }}>
            {attachments.map((a) => (
              <div
                key={a.public_id}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 10,
                  padding: "8px 12px",
                  border: "1px solid #e0e0e0",
                  borderRadius: 6,
                  fontSize: 14,
                  background: "#fafafa",
                }}
              >
                <span style={{ fontSize: 20 }}>{getIcon(a.original_name)}</span>
                
                  <a
                  href={a.url}
                  target="_blank"
                  rel="noreferrer"
                  style={{ flex: 1, color: "#1a73e8", textDecoration: "none" }}
                />
                  {a.original_name}
                {/* </a> */}
                <span style={{ color: "#888", fontSize: 12 }}>{formatSize(a.size)}</span>
                <span
                  onClick={() => removeAttachment(a.public_id)}
                  style={{ cursor: "pointer", color: "#999", fontWeight: "bold", fontSize: 16 }}
                >
                  ✕
                </span>
              </div>
            ))}
          </div>
        )}

        {/* Submit */}
        <motion.button
          whileTap={{ scale: 0.9 }}
          whileHover={{ color: "white", border: "white", background: "#63a763" }}
          className="email-submit"
          type="submit"
        >
          Submit
        </motion.button>
      </form>
    </div>
  );
};

export default Compose;