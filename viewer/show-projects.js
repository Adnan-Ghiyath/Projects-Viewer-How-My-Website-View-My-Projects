// show-projects.js
import { SaveProjects } from "./save-projects.js";

export class ShowProjects {
  constructor(projects = null) {
    this.grid = document.getElementById("projects");

    if (projects) {
      this.publishProjects(projects);
      this.saveProjects(projects);
    } else {
      this.loadAndShowOldProjects();
    }
  }

  publishProjects(projects) {
    if (!this.grid) {
      console.error("عنصر grid غير موجود");
      return;
    }

    if (!projects || projects.length === 0) {
      this.grid.innerHTML = '<p class="error">لا توجد مشاريع لعرضها</p>';
      return;
    }

    const cardsHTML = projects
      .map((project, index) => {
        // معالجة SubTitle للتأكد من أنه مصفوفة
        let tags = [];
        if (project.SubTitle) {
          // إذا كان string، حاول تحويله إلى JSON
          if (typeof project.SubTitle === "string") {
            try {
              const parsed = JSON.parse(project.SubTitle);
              tags = Array.isArray(parsed) ? parsed : [];
            } catch (e) {
              console.warn("SubTitle ليس JSON صالح", e);
              tags = [];
            }
          }
          // إذا كان object (قد يكون array أو object)
          else if (typeof project.SubTitle === "object") {
            tags = Array.isArray(project.SubTitle) ? project.SubTitle : [];
          }
        }

        const tagsHTML = tags
          .map((tag) => `<span class="tag">${tag}</span>`)
          .join("");

        return `
                <article class="project-card" style="animation-delay: ${index * 0.1}s">
                    ${project.is_featured ? '<span class="featured-badge">⭐ مميز</span>' : ""}
                    <div class="card-image-container">
                        <img src="${project.Img || "https://via.placeholder.com/300x200"}" 
                             alt="${project.Name || "مشروع"}" 
                             class="card-image" 
                             loading="lazy"
                             onerror="this.src='https://via.placeholder.com/300x200'">
                        <div class="card-overlay">
                            <div class="card-buttons">
                                ${
                                  project.Wep_PreviewBTN
                                    ? `<a href="${project.Wep_PreviewBTN}" target="_blank" class="card-btn card-btn-primary">
                                        معاينة
                                    </a>`
                                    : ""
                                }
                                ${
                                  project.Git_PreviewBTN
                                    ? `<a href="${project.Git_PreviewBTN}" target="_blank" class="card-btn card-btn-secondary">
                                        كود المصدر
                                    </a>`
                                    : ""
                                }
                            </div>
                        </div>
                    </div>
                    <div class="card-content">
                        <h3 class="card-title">${project.Name || "بدون عنوان"}</h3>
                        <p class="card-description">${project.Title || ""}</p>
                        <div class="card-tags">${tagsHTML}</div>
                    </div>
                </article>
            `;
      })
      .join("");

    this.grid.innerHTML = cardsHTML;
  }

  saveProjects(projects) {
    const saver = new SaveProjects(projects);
  }

  loadAndShowOldProjects() {
    const saver = new SaveProjects();
    const oldProjects = saver.getOldProjects();

    if (oldProjects.length > 0) {
      this.publishProjects(oldProjects);
    } else {
      console.log("لا توجد مشاريع محفوظة محلياً، ننتظر التحميل من الخادم");
    }
  }
}
