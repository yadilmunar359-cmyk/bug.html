function renderProject() {
    const container = document.getElementById("projectlist");
    if (!container) return;
    
    project.forEach(p => {
        const col = document.createElement("div")
        col.className = "col-md-4 mb-4";

        col.innerHTML = `
        <div class="card-container" style="width: 15rem;">
    <img src="web.jpg" alt="" srcset="">
    <div class="card-body">
   <h5 class="card-heading">web</h5>
    <p class="card-text">Some quick example text to build on the card title and make up the bulk of the card,s content</p>
    <a href="page.html?id=${p.id}" class="btn btn-primary mt-auto">Detail</a>
    <button class="btn btn-warning mt-2" data-bs-toggle="modal"
    data-bs-target="#editM0dal" onclick="openEdit(${p.id}">Edit</button>
    <button class="btn btn-warning mt-2" onclick="deleteproject(${p.id}">delete</button>
   </div>
   </div>`;
   container.appendChild(col);
        
    });
        
    
    
}