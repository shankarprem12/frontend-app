//https://eslint.org/docs/user-guide/configuring
module.exports = {
    root: true,
    extends: [
        "plugin:@typescript-eslint/recommended",
        "plugin:import/errors",
        "plugin:import/warnings",
        "plugin:import/typescript",
    ],
    settings: {
        "import/resolver": {
            node: {
                paths: ["src"],
                extensions: [".js", ".jsx", ".ts", ".tsx"],
            },
        },
    },
    rules: {
        "@typescript-eslint/no-explicit-any": ["off"],
        "import/no-unresolved": "off",
    },
};
