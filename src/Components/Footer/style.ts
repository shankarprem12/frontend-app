export const footerStyles = {
    padding: "4rem 2rem 2rem",
    img: {
        width: "3rem",
    },

    "> div": {
        width: "100%",
        padding: "2rem",
        display: "grid",
        gridTemplateColumns: "repeat(6, 1fr)",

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
                span: {
                    textDecoration: "underline",
                },
            },

            span: {
                fontWeight: "var(--font500)",
            },
        },

        "div:not(:first-of-type)": {
            display: "flex",
            flexDirection: "column",
            gap: "5px",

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

                img: {
                    width: "1.5rem",
                },

                ":hover": { textDecoration: "underline" },
            },
        },
    },

    "@media(max-width:465px)": {
        padding: "2rem",

        "> div": {
            gridTemplateColumns: "repeat(3, 1fr)",
            gridTemplateRows: "1fr 1fr",
            columnGap: "1rem",
            padding: "1rem",

            h2: {
                fontSize: "0.8rem",
                marginBottom: "0.25rem !important",
            },
            span: {
                fontSize: "0.8rem",
            },

            a: {
                fontSize: "0.7rem !important",
            },

            "div:last-of-type": {
                gap: 0,
            },

            "> div:nth-of-type(1)": {
                order: 4,
            },
            "> div:nth-of-type(2)": {
                order: 1,
            },
            "> div:nth-of-type(3)": {
                order: 2,
            },
            "> div:nth-of-type(4)": {
                order: 6,
            },
            "> div:nth-of-type(5)": {
                order: 3,
            },
            "> div:last-of-type": {
                order: 5,
            },
        },
    },
};
