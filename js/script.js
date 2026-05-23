const weddingBlocks = document.querySelectorAll(".wedding-block");

weddingBlocks.forEach((block) => {
    const tags = block.querySelectorAll(".wedding-block__tag");
    const descs = block.querySelectorAll(".wedding-block__desc");

    tags.forEach((tag) => {
        tag.addEventListener("click", () => {
            const target = tag.dataset.desc;

            tags.forEach((item) => item.classList.remove("is-active"));
            descs.forEach((desc) => desc.classList.remove("is-active"));

            tag.classList.add("is-active");

            const activeDesc = block.querySelector(`[data-desc-content="${target}"]`);
            if (activeDesc) {
                activeDesc.classList.add("is-active");
            }

            if (window.matchMedia("(max-width: 767px)").matches) {
                tag.scrollIntoView({
                    behavior: "smooth",
                    block: "nearest",
                    inline: "center"
                });
            }
        });
    });
});