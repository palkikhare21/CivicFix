import './style/ReportIssue.css'

const ReportIssue = () => {
  return (
    <main className="report-page">
      <header className="report-heading">
        <span className="report-eyebrow">COMMUNITY REPORTING</span>
        <h1>Report an Issue</h1>
        <p>Share the details of a civic problem so it can be reviewed.</p>
      </header>

      <form className="report-form">
        <label htmlFor="issue-title">Issue title</label>
        <input
          id="issue-title"
          name="title"
          type="text"
          placeholder="e.g. Pothole on Main Street"
          required
        />

        <div className="report-form-row">
          <div>
            <label htmlFor="issue-category">Category</label>
            <select id="issue-category" name="category" defaultValue="" required>
              <option value="" disabled>Select a category</option>
              <option value="road-damage">Road damage</option>
              <option value="garbage">Garbage</option>
              <option value="streetlight">Streetlight</option>
              <option value="drainage">Drainage</option>
              <option value="other">Other</option>
            </select>
          </div>

          <div>
            <label htmlFor="issue-location">Location</label>
            <input
              id="issue-location"
              name="location"
              type="text"
              placeholder="Street, area, or landmark"
              required
            />
          </div>
        </div>

        <label htmlFor="issue-description">Description</label>
        <textarea
          id="issue-description"
          name="description"
          rows="5"
          placeholder="Describe what happened and where."
          required
        />

        <label htmlFor="issue-photo">Photo (optional)</label>
        <input id="issue-photo" name="photo" type="file" accept="image/*" />

        <p className="report-notice">
          This form is a preview only; issue submission is not connected yet.
        </p>
        <button type="button" disabled>
          Submission not available yet
        </button>
      </form>
    </main>
  )
}

export default ReportIssue