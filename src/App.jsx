import { useState } from "react";
import "./App.css";

const DEFAULT_AVATAR =
  "https://cdn.pixabay.com/photo/2015/10/05/22/37/blank-profile-picture-973460_1280.png";

function App() {
  const [showModal, setShowModal] = useState(false);
  const [resume, setResume] = useState({
    name: "Nathan",
    role: "Frontend Developer",
    email: "nathan@example.com",
    phone: "+1 (555) 873-1201",
    location: "Austin, TX",
    skills: "JavaScript, React, Node.js",
    experience: "2 years at Tech Company",
    education: "B.Sc. in Computer Science",
    summary:
      "Builds clean and scalable web apps with a strong focus on UI performance.",
  });

  const [formData, setFormData] = useState({
    name: "",
    role: "",
    email: "",
    phone: "",
    location: "",
    skills: "",
    experience: "",
    education: "",
    summary: "",
  });

  // const [resume, setResume] = useState(null);
  const [errors, setErrors] = useState({});

  // Handle input change
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // Validation
  const validate = () => {
    const newErrors = {};

    if (!formData.name.trim()) newErrors.name = "Name is required";
    if (!formData.role.trim()) newErrors.role = "Role is required";
    if (!formData.email.trim()) newErrors.email = "Email is required";
    if (!formData.phone.trim()) newErrors.phone = "Phone is required";
    if (!formData.location.trim()) newErrors.location = "Location is required";
    if (!formData.skills.trim()) newErrors.skills = "Skills are required";
    if (!formData.experience.trim())
      newErrors.experience = "Experience is required";
    if (!formData.education.trim()) newErrors.education = "Education is required";
    if (!formData.summary.trim()) newErrors.summary = "Summary is required";

    if (formData.email && !/^\S+@\S+\.\S+$/.test(formData.email)) {
      newErrors.email = "Enter a valid email";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Submit form
  const handleSubmit = (e) => {
    e.preventDefault();

    if (validate()) {
      setResume(formData);
      setShowModal(false);
      setFormData({
        name: "",
        role: "",
        email: "",
        phone: "",
        location: "",
        skills: "",
        experience: "",
        education: "",
        summary: "",
      });
      setErrors({});
    }
  };

  return (
    <div className="container">
      <h1 className="page-title">Resume Builder</h1>
      {/* Resume Card */}
      {resume && (
        <div className="card">
          <h2 className="card-title">Resume Summary</h2>
          <img src={DEFAULT_AVATAR} alt="Profile" />
          <h2>{resume.name}</h2>
          <p>
            <strong>Role:</strong> {resume.role}
          </p>
          <p>
            <strong>Email:</strong> {resume.email}
          </p>
          <p>
            <strong>Phone:</strong> {resume.phone}
          </p>
          <p>
            <strong>Location:</strong> {resume.location}
          </p>
          <p><strong>Skills:</strong> {resume.skills}</p>
          <p><strong>Experience:</strong> {resume.experience}</p>
          <p>
            <strong>Education:</strong> {resume.education}
          </p>
          <p>
            <strong>Summary:</strong> {resume.summary}
          </p>
        </div>
      )}
      <button className="open-btn" onClick={() => setShowModal(true)}>
        Create Resume
      </button>

      {/* Modal */}
      {showModal && (
        <div className="modal">
          <div className="modal-content">
            <h2>Enter Resume Details</h2>

            <form onSubmit={handleSubmit}>
              <input
                type="text"
                name="name"
                placeholder="Name"
                value={formData.name}
                onChange={handleChange}
              />
              {errors.name && <span className="error">{errors.name}</span>}

              <input
                type="text"
                name="role"
                placeholder="Role"
                value={formData.role}
                onChange={handleChange}
              />
              {errors.role && <span className="error">{errors.role}</span>}

              <input
                type="email"
                name="email"
                placeholder="Email"
                value={formData.email}
                onChange={handleChange}
              />
              {errors.email && <span className="error">{errors.email}</span>}

              <input
                type="tel"
                name="phone"
                placeholder="Phone"
                value={formData.phone}
                onChange={handleChange}
              />
              {errors.phone && <span className="error">{errors.phone}</span>}

              <input
                type="text"
                name="location"
                placeholder="Location"
                value={formData.location}
                onChange={handleChange}
              />
              {errors.location && (
                <span className="error">{errors.location}</span>
              )}

              <input
                type="text"
                name="skills"
                placeholder="Skills"
                value={formData.skills}
                onChange={handleChange}
              />
              {errors.skills && <span className="error">{errors.skills}</span>}

              <input
                type="text"
                name="experience"
                placeholder="Experience"
                value={formData.experience}
                onChange={handleChange}
              />
              {errors.experience && (
                <span className="error">{errors.experience}</span>
              )}

              <input
                type="text"
                name="education"
                placeholder="Education"
                value={formData.education}
                onChange={handleChange}
              />
              {errors.education && (
                <span className="error">{errors.education}</span>
              )}

              <textarea
                name="summary"
                placeholder="Professional Summary"
                value={formData.summary}
                onChange={handleChange}
                rows={3}
              />
              {errors.summary && <span className="error">{errors.summary}</span>}

              <div className="btn-group">
                <button type="button" onClick={() => setShowModal(false)}>
                  Cancel
                </button>
                <button type="submit">Save</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;