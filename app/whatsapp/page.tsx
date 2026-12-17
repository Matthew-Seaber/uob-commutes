import { redirect } from "next/navigation";

export default async function RedirectPage() {
    redirect(
      "https://docs.google.com/forms/d/e/1FAIpQLSdxfh8KQBPI4aVsCXkdYfMm9ZD11Stpzdi4vkicLYk-XglhCw/viewform",
    );
}