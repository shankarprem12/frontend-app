import pdf from "../../../Assets/pdf.webp";
import { docsImageStyle } from "../../../Style/style";

function UserDocsImgContainer({ item }: { item: string }) {
    const arr = item?.split(".");
    const src = arr[arr.length - 1] === "pdf" ? pdf : item;
    return <img style={docsImageStyle} src={src} />;
}

export default UserDocsImgContainer;
