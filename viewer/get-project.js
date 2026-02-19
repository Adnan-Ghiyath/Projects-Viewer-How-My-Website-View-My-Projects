// get-project.js
import { SUPABASE_URL, SUPABASE_KEY, TABLE_NAME } from "./config.js";
import { ShowProjects } from "./show-projects.js";
import { SaveProjects } from "./save-projects.js";

export class GetProject {
  // التحقق من وجود مشاريع جديدة
  static async checkNewProject() {
    try {
      // الحصول على العدد القديم
      const saveManager = new SaveProjects();
      const oldProjects = saveManager.getOldProjects();
      const oldCount = oldProjects.length;

      // جلب العدد الجديد من Supabase (استعلام count)
      const countResponse = await fetch(
        `${SUPABASE_URL}/rest/v1/${TABLE_NAME}?select=id`,
        {
          headers: {
            apikey: SUPABASE_KEY,
            Authorization: `Bearer ${SUPABASE_KEY}`,
          },
        },
      );

      if (!countResponse.ok) {
        throw new Error(`فشل جلب العدد: ${countResponse.status}`);
      }
      console.log(
        "Statuse code for Projects Count is =>",
        countResponse.status,
      );
      // الـ response سيكون مصفوفة من الكائنات {id}، نأخذ الطول
      const countData = await countResponse.json();
      const newCount = countData.length;

      if (newCount > oldCount) {
        console.log(
          `تم اكتشاف مشاريع جديدة: العدد القديم ${oldCount}، الجديد ${newCount}`,
        );

        await this.getAllProjects();
      } else {
        console.log("لا توجد مشاريع جديدة، عرض المحفوظة محلياً");

        new ShowProjects();
      }
    } catch (error) {
      console.error("خطأ في checkNewProject:", error);

      new ShowProjects();
    }
  }

  static async getAllProjects() {
    try {
      const response = await fetch(`${SUPABASE_URL}/rest/v1/${TABLE_NAME}`, {
        headers: {
          apikey: SUPABASE_KEY,
          Authorization: `Bearer ${SUPABASE_KEY}`,
        },
      });

      if (!response.ok) {
        throw new Error(
          `فشل الاتصال: ${response.status} ${response.statusText}`,
        );
      }
      console.log("Statuse code for Projects is =>", response.status);

      const projects = await response.json();

      // التحقق من صحة البيانات
      if (!Array.isArray(projects)) {
        throw new Error("البيانات المستلمة ليست مصفوفة");
      }

      new ShowProjects(projects);
    } catch (error) {
      console.error("فشل جلب المشاريع:", error);
      const grid = document.getElementById("projects");
      if (grid) {
        grid.innerHTML = `<p class="error">حدث خطأ أثناء تحميل المشاريع: ${error.message}</p>`;
      }
    }
  }
}
