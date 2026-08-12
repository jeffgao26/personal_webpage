function renderLog(data, containerId, type) {
  const container = document.getElementById(containerId);

  if (!data || data.length === 0) {
    container.innerHTML = '<p>No entries yet.</p>';
    return;
  }

  container.innerHTML = data.map(entry => {
    let html = `
      <div class="log-entry ${type}">
        <div class="log-entry-header">
          ${entry.title ? `<div class="log-entry-title">${entry.title}</div>` : ''}
          <div class="log-entry-date">${entry.date}</div>
        </div>
        <div class="log-entry-text">${entry.text}</div>
    `;

    if (entry.tags && entry.tags.length > 0) {
      html += `
        <div class="log-entry-tags">
          ${entry.tags.map(tag => `<span class="tag">${tag}</span>`).join('')}
        </div>
      `;
    }

    if (entry.resource) {
      html += `
        <div class="log-entry-resource">
          <a href="${entry.resource.url}" target="_blank">${entry.resource.label}</a>
        </div>
      `;
    }

    html += '</div>';
    return html;
  }).join('');
}
