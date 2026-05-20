# SportSync — Sports Event Management System

SportSync is a responsive, client-side web application designed to streamline institutional sports event coordination. It provides a modular, role-based dashboard system tailored for sports meets, enabling administrators, sports faculty, volunteers, and student participants to interact seamlessly.

This project was structured with a modular architecture (HTML5, CSS3, and Vanilla JavaScript ES6) to demonstrate clean coding practices, modern design tokens, and state-driven DOM rendering without external frameworks or heavy dependencies.

---

## 🚀 Features

SportSync supports **four distinct user roles**, each with a dedicated sub-portal and specialized views:

### 1. 🛡️ Administrator Portal
* **Dashboard Overview**: Monitor total events, registered participants, active volunteers, and host vs. external institutions.
* **Pending Approvals**: Review and approve volunteer registrations and faculty roles.
* **Event Management**: View detailed metrics for all sports disciplines.
* **Sports Faculty & Volunteers Registry**: Maintain access permissions and track assigned responsibilities.
* **System Settings**: Configure institutional meta information (name, meet dates, emails) and notify participants.

### 2. 🎓 Sports Faculty Portal
* **My Dashboard**: Overview of supervised events, registered students, and published results.
* **Event Creator**: Create and submit new events (date, time, venue, rules, gender eligibility, capacity) for admin approval.
* **Team Management**: Add on-ground volunteers and view/export student participant lists.
* **Publish Results**: Input gold, silver, and bronze podium finishers and broadcast immediate updates.

### 3. 🙋 Volunteer Portal
* **Duty Schedule**: Check assigned duties across registration desks, timing equipment setup, and logistics.
* **Live Scoring**: Input official scores/timings (e.g., heats and finals for the 100m sprint) in real-time.
* **Check-in Monitor**: View and check in arriving student participants.
* **Accommodation Tracker**: Oversee block and room assignments for external out-of-town participants.

### 4. 🏃 Student Participant Portal
* **Available Events**: Browse events, check remaining slots, and join matches.
* **Self Registration**: Join sports events as an individual or team.
* **My Schedule & Portal**: Check personal schedules (e.g., warm-up times, lanes, volunteer contact info).
* **Live Outcomes**: View published podium results instantly.

---

## 🛠️ Technology Stack & Architecture

* **Markup**: Semantic HTML5 structures.
* **Styles**: Modern CSS3.
  * Harmonious teal/amber/blue color palette driven by CSS Custom Properties (`:root` tokens).
  * Responsive grids (`grid-template-columns`) and flexboxes for mobile-first compatibility.
  * Modern visual tokens: smooth transition animations, hover state effects, curved cards, custom badges, and interactive feedback.
* **Logic**: Vanilla JavaScript (ES6+).
  * State-driven SPA routing (`loadPage` and `switchRole`) which renders page views dynamically using functional templates.
  * Local data representation simulating backend response schemas for instant state interaction.

---

## 📂 Project Structure

```text
sports-event-management/
├── index.html       # Application shell (head metadata, DOM mount points, layout frame)
├── styles.css       # Clean styling system (CSS variables, page layouts, components)
├── app.js          # SPA navigation logic, role switcher, and dynamic page template renderers
├── .gitignore      # Basic git exclusions
└── README.md        # Professional documentation (this file)
```

---

## 📥 How to Run the Project

Since the project uses vanilla web standards, there are **no installation scripts or build bundles required**:

1. Clone or download this repository.
2. Open the `index.html` file in any modern web browser (Chrome, Firefox, Safari, Edge).
3. Switch roles in the sidebar switcher to explore the portal features.
