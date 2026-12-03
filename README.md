# ITServicePro — IT Services Management Portal

ITServicePro is a frontend-based IT Services Management (ITSM) portal built using **HTML5, CSS3, and vanilla JavaScript**. It demonstrates common IT service workflows through a responsive, interactive interface.

## Features

- **Dashboard:** Ticket statistics, ticket priorities, pending service requests, and managed asset metrics.
- **Service Catalog:** Browse IT services, search and filter offerings, view service details, and navigate to service requests.
- **Ticket Management:** Create, view, edit, search, filter, update, and delete tickets.
- **Service Requests:** Submit and manage IT service requests and track their status.
- **Asset Management:** Maintain an asset inventory, update asset details and status, and search or filter assets.
- **Client Management:** Create, view, edit, search, and delete client records.
- **Knowledge Base:** Browse technical articles, search article content, filter by category, and view article details.
- **Reports & Analytics:** Review ticket metrics, filter reports by date, and export ticket data as CSV.
- **Demo Accounts & Roles:** Explore the interface using simulated Admin, Technician, Client, and Guest roles.
- **User Interface:** Responsive layout, dark mode, and persistent browser-based demo data.

## Technology Stack

| Technology | Purpose |
|---|---|
| HTML5 | Page structure and forms |
| CSS3 | Styling, responsive layouts, and themes |
| JavaScript (ES6+) | UI interactions, application logic, and data management |
| LocalStorage | Persisting supported demo data in the browser |
| SessionStorage | Maintaining supported demo-session information |

No build process or package installation is required.

## Run Locally

### Option 1: Python HTTP Server

1. Download or clone this repository.
2. Open a terminal in the project folder.
3. Run:

   ```bash
   python -m http.server 8000
   ```

4. Open `http://localhost:8000` in your browser.

If the `python` command is unavailable, try `python3 -m http.server 8000`.

### Option 2: VS Code Live Server

1. Open the project folder in Visual Studio Code.
2. Install the Live Server extension if necessary.
3. Right-click `index.html` and select **Open with Live Server**.

## Project Structure

```text
ITServicePro/
├── index.html
├── style.css
├── script.js
└── README.md
```

The project may include additional files if they are present in the repository.

## Testing

The following application workflows were tested locally:

- Navigation between application modules
- Ticket creation, editing, status updates, deletion, and persistence
- Service request creation and persistence
- Asset and client management workflows
- Knowledge Base search, filtering, and article viewing
- Report date filtering and CSV export
- Dashboard metrics and Service Catalog search and filtering
- Demo role selection, responsive layout, and dark mode

## Important Limitations

- This is a **frontend demonstration project**, not a production ITSM platform.
- Supported records are stored in the browser; there is no server-side database or backend API.
- Demo roles are intended to demonstrate different interface experiences. They do not provide production-grade authentication, authorization, or data isolation.
- Browser storage is local to the browser and origin. Clearing browser data may remove saved demo records.
- Do not enter real client information, passwords, or confidential business data.

## Deployment

The static frontend can be deployed using GitHub Pages, Netlify, or another static hosting provider.

For GitHub Pages, open the repository's **Settings → Pages**, choose the deployment source and branch, and save the settings. After deployment, use the URL provided by GitHub Pages to access the site.

Deployment must be completed separately; a repository upload alone does not publish the live website.

## Learning Outcomes

This project provides practical experience with:

- Structuring a multi-module web application using HTML
- Building responsive interfaces with CSS
- Implementing interactive workflows using JavaScript
- Managing browser-based data persistence
- Creating search, filter, form, and reporting features
- Testing application workflows and preparing a project for GitHub

## License

No license has been specified yet. Add a license if you intend to publish the project under specific reuse terms.
## Internship Task Details

- **Task Name:** IT Services Portal
- **Task ID:** WD-SW-002
- **Student Code:** DAS-SW-002
- **Company:** Data Alcott Systems

**Task Link:** https://www.freeinternships.in/blog/

## Project Links

- **GitHub Repository:** https://github.com/Srujana-Allada/ITServicePro
- **Live Website:** https://srujana-allada.github.io/ITServicePro/
- **YouTube Demo Video:** https://youtu.be/9W6d7w_TUP8
