import { redirect } from "next/navigation";

export default async function RedirectPage() {
    redirect(
      "https://open.spotify.com/playlist/3CyW1GXufB2cC9DNss8Gvb",
    );
}