import { redirect } from "@sveltejs/kit";
const PUBLIC_API_URL = "https://backend-cocinas-rodri-v1.azurewebsites.net";
const ssr = false;
const load = async ({ fetch }) => {
  const apiUrl = PUBLIC_API_URL;
  let r;
  try {
    r = await fetch(`${apiUrl}/api/auth/me/`, {
      credentials: "include"
    });
  } catch (e) {
    throw redirect(302, "/login");
  }
  if (!r.ok) {
    throw redirect(302, "/login");
  }
  const me = await r.json();
  if (!me.authenticated) {
    throw redirect(302, "/login");
  }
  if (!me.is_staff) {
    throw redirect(302, "/");
  }
  return { me };
};
export {
  load,
  ssr
};
