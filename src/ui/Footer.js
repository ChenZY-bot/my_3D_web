import footerData from '../data/footerData.json';

export function renderFooter() {
    const footerContainer = document.querySelector('#site-footer');
    
    // 防御 1：如果网页里连这个插槽都没有，就静默退出
    if (!footerContainer) return;

    footerContainer.innerHTML = ''; 

    // 防御 2：确保读取到的 JSON 真的是一个数组
    if (!Array.isArray(footerData)) {
        console.error(" footerData.json 格式不对，应该是一个数组 []");
        return;
    }

    footerData.forEach(column => {
        const colDiv = document.createElement('div');
        colDiv.className = 'footer-column';

        const title = document.createElement('h3');
        // 防御 3：如果 JSON 里忘写 title 了，给个默认值防止报错
        title.textContent = column.title || "默认栏目";
        colDiv.appendChild(title);

        if (Array.isArray(column.links)) {
            column.links.forEach(linkData => {
                const a = document.createElement('a');
                a.href = linkData.url || "#";
                a.textContent = linkData.label || "链接";
                colDiv.appendChild(a);
            });
        }

        footerContainer.appendChild(colDiv);
    });
}