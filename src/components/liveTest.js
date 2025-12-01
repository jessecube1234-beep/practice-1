export default function createLiveTest() {
    const box = document.createElement("div");
    box.className = "live-test";
    box.textContent = "This is a live test component.";
    return box;
}