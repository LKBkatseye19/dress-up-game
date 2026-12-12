function changeItem(layerId, imageFile) {
    const layer = document.getElementById(layerId);
    layer.src = imageFile;
    // Hide the image tag if empty so broken-image icons don't appear
    layer.style.display = imageFile ? 'block' : 'none';
}