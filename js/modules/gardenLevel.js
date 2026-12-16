/**
 * Módulo de Nível do Jardim (Gamificação)
 * Simula a evolução do perfil do usuário no app Android (ProfileScreen.kt).
 */

export function initGardenLevel() {
  const rangeInput = document.querySelector('#levelRange');
  if (!rangeInput) return;

  const thresholds = [0, 1, 3, 6, 10];
  const levelNames = ['Semente', 'Broto', 'Jardineira', 'Botânica', 'Mestra do Jardim'];
  
  const countOutput = document.querySelector('#levelCount');
  const messageOutput = document.querySelector('#levelMsg');
  const levelCells = Array.from(document.querySelectorAll('#levelTrack span'));

  function updateLevelDisplay() {
    const plantCount = parseInt(rangeInput.value, 10) || 0;
    let currentLevel = 0;

    thresholds.forEach((threshold, index) => {
      if (plantCount >= threshold) {
        currentLevel = index;
      }
    });

    if (countOutput) {
      countOutput.textContent = plantCount;
    }

    levelCells.forEach((cell, index) => {
      cell.classList.toggle('reached', index < currentLevel);
      cell.classList.toggle('current', index === currentLevel);
    });

    if (messageOutput) {
      if (plantCount === 0) {
        messageOutput.textContent = 'Adicione sua primeira planta para começar a crescer.';
      } else if (currentLevel === levelNames.length - 1) {
        messageOutput.textContent = 'Você chegou ao topo do jardim!';
      } else {
        const remaining = thresholds[currentLevel + 1] - plantCount;
        const nextLevelName = levelNames[currentLevel + 1];
        messageOutput.textContent = `Faltam ${remaining} para ${nextLevelName}`;
      }
    }
  }

  rangeInput.addEventListener('input', updateLevelDisplay);
  updateLevelDisplay();
}
