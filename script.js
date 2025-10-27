document.getElementById("storyForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const hobby = document.getElementById("hobby").value.trim();
  const color = document.getElementById("color").value.trim();

  const story = `
    As the stars twinkled in the ${color} sky, ${name} curled up with a cozy blanket.
    After a long day filled with ${hobby}, it was time to rest.
    Outside, the moon whispered gentle dreams, and inside, peace filled the room.
    “Good night, ${name},” the stars seemed to say. “May your dreams be as bright as your favorite color.”
  `;

  document.getElementById("storyOutput").textContent = story;
});