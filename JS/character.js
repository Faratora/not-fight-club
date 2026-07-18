document.addEventListener('DOMContentLoaded', () => {
    let playerName = NameManager.getName();
    const savedAvatar = localStorage.getItem('selectedAvatar');

    const avatar = document.getElementById('avatar');
    const changeBtn = document.getElementById('changeAvatarBtn');
    const modal = document.getElementById('avatarModal');
    const closeModal = document.getElementById('closeAvatarModal');
    const options = document.querySelectorAll('.avatar-options img');

    if (avatar && savedAvatar) {
        avatar.src = savedAvatar;
    }

    if (changeBtn && modal) {
        changeBtn.addEventListener('click', () => {
            modal.classList.remove('hidden');
        });
    }

    if (closeModal && modal) {
        closeModal.addEventListener('click', () => {
            modal.classList.add('hidden');
        });
    }

    options.forEach((img) => {
        img.addEventListener('click', () => {
            const newSrc = img.dataset.avatar;
            if (avatar) avatar.src = newSrc;
            localStorage.setItem('selectedAvatar', newSrc);
            modal.classList.add('hidden');

            const battleAvatar = document.getElementById('battleAvatar');
            if (battleAvatar) battleAvatar.src = newSrc;
        });
    });

    const displayContainer = document.getElementById('nameDisplayContainer');
    const editContainer = document.getElementById('nameEditContainer');
    const nameDisplaySpan = document.getElementById('playerNameDisplay');
    const editBtn = document.getElementById('editNameBtn');
    const nameInputInline = document.getElementById('playerNameInput');
    const saveInlineBtn = document.getElementById('saveInlineBtn');
    const cancelEditBtn = document.getElementById('cancelEditBtn');

    function refreshName() {
        if (nameDisplaySpan) nameDisplaySpan.textContent = playerName;
        const battleName = document.getElementById('playerName');
        if (battleName) battleName.textContent = playerName;
    }
    refreshName();

    if (editBtn) {
        editBtn.addEventListener('click', () => {
            if (nameInputInline) nameInputInline.value = playerName;
            if (displayContainer) displayContainer.classList.add('hidden');
            if (editContainer) editContainer.classList.remove('hidden');
            if (nameInputInline) nameInputInline.focus();
        });
    }

    if (saveInlineBtn) {
        saveInlineBtn.addEventListener('click', () => {
            const newName = nameInputInline.value.trim();
            if (!newName) return alert('Name cannot be empty');
            NameManager.setName(newName);
            playerName = newName;
            refreshName();
            if (editContainer) editContainer.classList.add('hidden');
            if (displayContainer) displayContainer.classList.remove('hidden');
        });
    }

    if (cancelEditBtn) {
        cancelEditBtn.addEventListener('click', () => {
            if (editContainer) editContainer.classList.add('hidden');
            if (displayContainer) displayContainer.classList.remove('hidden');
        });
    }

    const battleAvatar = document.getElementById('battleAvatar');
    if (battleAvatar && savedAvatar) {
        battleAvatar.src = savedAvatar;
    }
});
