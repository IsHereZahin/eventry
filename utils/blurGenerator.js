import { getPlaiceholder } from "plaiceholder";

export default async function getBlurGenerator(imageUrl) {
    const buffer = await fetch(imageUrl).then(async (res) =>
        Buffer.from(await res.arrayBuffer())
    );

    const data = await getPlaiceholder(buffer);
    return data;
}