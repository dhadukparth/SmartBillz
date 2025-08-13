export const generateFileName = (format: any, userId: string): string => {
  const timestamp = new Date().toISOString().split("T")[0];
  return `user_data_${userId}_${timestamp}.${format}`;
};

export const convertToFormat = (data: any, format: any): string => {
  switch (format) {
    case "json":
      return JSON.stringify(data, null, 2);

    case "csv":
      // Convert to CSV format
      let csv = "Category,Field,Value\n";

      // Profile data
      Object.entries(data.profile).forEach(([key, value]) => {
        csv += `Profile,${key},"${value}"\n`;
      });

      // Preferences data
      Object.entries(data.preferences).forEach(([key, value]) => {
        csv += `Preferences,${key},"${value}"\n`;
      });

      // Usage data
      Object.entries(data.usage).forEach(([key, value]) => {
        if (Array.isArray(value)) {
          csv += `Usage,${key},"${value.join(", ")}"\n`;
        } else {
          csv += `Usage,${key},"${value}"\n`;
        }
      });

      return csv;

    case "pdf":
      // For PDF, we'll return HTML that can be converted to PDF
      return `
        <html>
          <head>
            <title>User Data Report</title>
            <style>
              body { font-family: Arial, sans-serif; margin: 20px; }
              h1 { color: #6C5CE7; }
              h2 { color: #2c3e50; border-bottom: 2px solid #ecf0f1; padding-bottom: 5px; }
              .section { margin-bottom: 20px; }
              .item { margin: 5px 0; }
            </style>
          </head>
          <body>
            <h1>User Data Report</h1>
            <div class="section">
              <h2>Profile Information</h2>
              <div class="item"><strong>Name:</strong> ${
                data.profile.name
              }</div>
              <div class="item"><strong>Email:</strong> ${
                data.profile.email
              }</div>
              <div class="item"><strong>Phone:</strong> ${
                data.profile.phone || "Not provided"
              }</div>
              <div class="item"><strong>Member Since:</strong> ${new Date(
                data.profile.createdAt
              ).toLocaleDateString()}</div>
            </div>
            <div class="section">
              <h2>Usage Statistics</h2>
              <div class="item"><strong>Total Sessions:</strong> ${
                data.usage.totalSessions
              }</div>
              <div class="item"><strong>Time Spent:</strong> ${Math.round(
                data.usage.totalTimeSpent / 3600
              )} hours</div>
              <div class="item"><strong>Features Used:</strong> ${data.usage.featuresUsed.join(
                ", "
              )}</div>
            </div>
            <div class="section">
              <h2>Recent Activity</h2>
              ${data.activity
                .map(
                  (activity: any) =>
                    `<div class="item"><strong>${
                      activity.action
                    }:</strong> ${new Date(
                      activity.timestamp
                    ).toLocaleDateString()} - ${activity.details || ""}</div>`
                )
                .join("")}
            </div>
          </body>
        </html>
      `;

    default:
      return JSON.stringify(data, null, 2);
  }
};
