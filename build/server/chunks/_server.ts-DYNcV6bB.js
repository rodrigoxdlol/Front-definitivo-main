import { r as redirect } from './index-BnYI1yoS.js';

const POST = async ({ cookies }) => {
  cookies.delete("jwt", { path: "/" });
  cookies.delete("rt", { path: "/" });
  throw redirect(303, "/");
};

export { POST };
//# sourceMappingURL=_server.ts-DYNcV6bB.js.map
