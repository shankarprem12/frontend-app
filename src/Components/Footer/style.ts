export const footerStyles = {
    padding: "4rem 0 0",
    "*": { color: "white !important" },
    img: { width: "3.5rem" },

    "> div": {
        width: "100%",
        padding: "2rem 2rem 4rem 2rem",
        backgroundColor: "var(--color-footer-bg)",
        borderRadius: 0,

        "> div": {
            display: "grid",
            gridTemplateColumns: "repeat(4, 1fr)",
            // MAIN LOGO CONTAINER
            "div:first-of-type": {
                width: "75%",
                display: "flex",
                flexDirection: "column",
                justifyContent: "flex-start",
                alignItems: "center",
                cursor: "pointer",
                gap: "8px",

                ":hover": {
                    span: { textDecoration: "underline" },
                },

                span: { fontWeight: "var(--font500)" },
            },

            "> div:not(:first-of-type)": {
                display: "flex",
                flexDirection: "column",
                alignItems: "flex-start",
                gap: "5px",

                "@media(max-width:465px)": { alignItems: "center" },

                h2: {
                    color: "var(--color-footer-heading)",
                    fontWeight: "var(--font600)",
                    textTransform: "uppercase",
                    marginBottom: "0.5rem",
                },

                a: {
                    color: "var(--color-footer-links)",
                    fontWeight: "var(--font500)",
                    fontSize: "0.8rem",
                    width: "max-content",
                    display: "flex",
                    alignItems: "center",
                    gap: "8px",

                    img: { width: "1.5rem" },

                    ":hover": { textDecoration: "underline" },
                },
            },

            "> div:last-of-type": {
                "> div": { alignItems: "flex-start" },
            },
        },
    },

    "@media(max-width:465px)": {
        "> div": {
            padding: "1rem 1rem 2rem 1rem",
            img: { width: "2rem" },
            span: { fontSize: "0.8rem" },
            h2: { fontSize: "0.7rem", marginBottom: "0.25rem !important" },

            a: {
                fontSize: "0.6rem !important",
                gap: "5px !important",

                img: { width: "1rem !important" },
            },

            "> div": {
                gridTemplateColumns: "repeat(3, 1fr)",
                gridTemplateRows: "1fr 1fr",
                columnGap: "1rem",
                rowGap: "2rem",

                "> div:last-of-type": {
                    gridColumn: "span 3",
                    alignItems: "center",

                    "> div": {
                        gap: "1rem",
                        flexDirection: "row",
                        alignItems: "center",
                        justifyContent: "center",
                    },
                },
            },
        },
    },
};
