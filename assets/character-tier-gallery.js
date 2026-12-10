(() => {
  const characters = window.characterTierSections || [];
  const grid = document.querySelector("[data-character-tier-grid]");
  const search = document.querySelector("[data-character-search]");
  const realmFilter = document.querySelector("[data-character-realm]");
  const count = document.querySelector("[data-character-count]");
  const empty = document.querySelector("[data-character-empty]");
  const dialog = document.querySelector(".character-tier-gallery__dialog");
  const dialogTitle = document.querySelector("#character-tier-dialog-title");
  const dialogImage = document.querySelector("[data-character-dialog-image]");
  const dialogRealm = document.querySelector("[data-character-dialog-realm]");
  const dialogPart = document.querySelector("[data-character-dialog-part]");
  const dialogBody = document.querySelector("[data-character-tier-dialog-body]");
  if (!grid || !dialog || !dialogTitle || !dialogImage || !dialogBody) return;
  const portrait = dialogImage.parentElement;

  const normalize = value => String(value || "").toLocaleLowerCase("es").normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  const cards = characters.map(character => {
    const card = document.createElement("button");
    card.type = "button";
    card.className = "character-tier-gallery__card";
    card.dataset.realm = character.realmKey;
    card.dataset.search = normalize([character.name, character.realm, character.part].join(" "));
    card.setAttribute("aria-haspopup", "dialog");
    card.setAttribute("aria-label", `Ver ficha de ${character.name}`);

    const art = document.createElement("span");
    art.className = "character-tier-gallery__art";
    const image = document.createElement("img");
    image.src = character.image;
    image.alt = character.name;
    image.loading = "lazy";
    image.decoding = "async";
    art.append(image);

    const name = document.createElement("span");
    name.className = "character-tier-gallery__name";
    name.textContent = character.name;
    const meta = document.createElement("span");
    meta.className = "character-tier-gallery__meta";
    const realm = document.createElement("span");
    realm.className = "character-tier-gallery__realm-label";
    realm.textContent = character.realm;
    const part = document.createElement("span");
    part.className = "character-tier-gallery__part-label";
    part.textContent = character.part;
    meta.append(realm, part);
    card.append(art, name, meta);
    card.addEventListener("click", () => {
      dialogTitle.textContent = character.name;
      const idleImage = document.createElement("img");
      idleImage.className = dialogImage.className;
      idleImage.alt = `Idle estático de ${character.name}`;
      idleImage.src = character.image;
      portrait.replaceChildren(idleImage);
      const idleSource = new Image();
      idleSource.decoding = "async";
      idleSource.onload = () => {
        if (!portrait.contains(idleImage)) return;
        const sourceCanvas = document.createElement("canvas");
        sourceCanvas.width = idleSource.naturalWidth;
        sourceCanvas.height = idleSource.naturalHeight;
        const sourceContext = sourceCanvas.getContext("2d", { alpha: true });
        if (!sourceContext) {
          idleImage.src = character.image;
          idleSource.src = "";
          return;
        }
        try {
          sourceContext.drawImage(idleSource, 0, 0);
          const crop = character.idleCrop;
          if (!crop) throw new Error(`No hay encuadre guardado para ${character.name}.`);
          const scaleX = sourceCanvas.width / crop.sourceWidth;
          const scaleY = sourceCanvas.height / crop.sourceHeight;
          const cropX = crop.x * scaleX;
          const cropY = crop.y * scaleY;
          const cropWidth = crop.width * scaleX;
          const cropHeight = crop.height * scaleY;
          const canvas = document.createElement("canvas");
          canvas.className = idleImage.className;
          canvas.width = 600;
          canvas.height = 1000;
          canvas.setAttribute("role", "img");
          canvas.setAttribute("aria-label", idleImage.alt);
          const context = canvas.getContext("2d", { alpha: true });
          if (!context) throw new Error("No se pudo crear el lienzo del idle.");
          const scale = Math.min(560 / cropWidth, 550 / cropHeight);
          const drawWidth = cropWidth * scale;
          const drawHeight = cropHeight * scale;
          context.drawImage(sourceCanvas, cropX, cropY, cropWidth, cropHeight,
            (canvas.width - drawWidth) / 2, (canvas.height - drawHeight) / 2, drawWidth, drawHeight);
          portrait.replaceChildren(canvas);
        } catch {
          idleImage.src = character.image;
        }
        idleSource.src = "";
      };
      idleSource.onerror = () => {
        if (portrait.contains(idleImage)) idleImage.src = character.image;
      };
      idleSource.src = character.idle || character.image;
      dialogRealm.textContent = character.realm;
      dialogRealm.dataset.realm = character.realmKey;
      dialogPart.textContent = `Apartado ${character.part} · Manual del Guardián I`;
      dialogBody.innerHTML = character.html;
      if (typeof dialog.showModal === "function") dialog.showModal();
      else dialog.setAttribute("open", "");
    });
    return card;
  });

  function update() {
    const query = normalize(search?.value.trim());
    const realm = realmFilter?.value || "";
    const visible = cards.filter(card => (!query || card.dataset.search.includes(query)) && (!realm || card.dataset.realm === realm));
    grid.replaceChildren(...visible);
    if (count) count.textContent = `Mostrando ${visible.length} de ${characters.length} personajes`;
    if (empty) empty.hidden = visible.length > 0;
  }

  grid.replaceChildren(...cards);
  search?.addEventListener("input", update);
  realmFilter?.addEventListener("change", update);
  dialog.addEventListener("click", event => {
    if (event.target === dialog || event.target.closest("[data-character-tier-close]")) dialog.close();
  });
  update();
})();
