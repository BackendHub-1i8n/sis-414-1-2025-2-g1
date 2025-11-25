import { cn } from "@/lib/utils";
import { Icons } from "../Icons";
import { buttonVariants } from "../Button.astro";
import { useState } from "react";
import { loginRequest } from "@/lib/service.auth";

export const Login = () => {
  //get    //set
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const enviarFormulario = async (e: React.FormEvent) => {
    e.preventDefault();

    setError(null);
    setLoading(true); //cargando!!
    try {
      console.log(email);
      console.log(password);
      //LLAMANDO AQUI LLAMO AL SERVICIO DE SERVICE.AUTH.TS
      const getUserAuth = await loginRequest({ email, password });
      localStorage.setItem("user", JSON.stringify(getUserAuth));
      console.log("getUserAuth");
      window.location.href = "/dashboard/dashboard";
      console.log("redirigiendo!");
    } catch (error: any) {
      console.error(error);
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-full flex-col justify-center py-12 sm:px-6 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-md">
        <Icons.Logo className="mx-auto h-10 w-auto" />
        <h2 className="mt-6 text-center text-2xl font-bold leading-9 tracking-tight">
          Sign in to your account
        </h2>
        <h4 className="mt-6 text-center text-2xl font-bold leading-9 tracking-tight">{error}</h4>
      </div>

      <div className="mt-10 sm:mx-auto sm:w-full sm:max-w-[480px]">
        <div className="px-6 py-12 shadow sm:rounded-lg sm:px-12">
          <form className="space-y-6" onSubmit={enviarFormulario}>
            <div>
              <label
                htmlFor="email"
                className="block text-sm font-medium leading-6"
              >
                Email address
              </label>
              <div className="mt-2">
                <input
                  id="email"
                  name="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="johndoe@gmail.com"
                  className="block bg-background w-full rounded-md border-0 py-1.5 shadow-sm ring-1 ring-inset ring-border placeholder:text-muted-foreground focus:ring-2 focus:ring-inset focus:ring-primary sm:text-sm sm:leading-6"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="password"
                className="block text-sm font-medium leading-6"
              >
                Password
              </label>
              <div className="mt-2">
                <input
                  id="password"
                  name="password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="block bg-background w-full rounded-md border-0 py-1.5 shadow-sm ring-1 ring-inset ring-border placeholder:text-muted-foreground focus:ring-2 focus:ring-inset focus:ring-primary sm:text-sm sm:leading-6"
                />
              </div>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <input
                  id="remember-me"
                  name="remember-me"
                  type="checkbox"
                  className="h-4 w-4 rounded border-border text-primary focus:ring-primary"
                />
                <label
                  htmlFor="remember-me"
                  className="ml-3 block text-sm leading-6"
                >
                  Remember me
                </label>
              </div>

              <div className="text-sm leading-6">
                <a
                  href="#"
                  className="font-semibold text-primary hover:text-primary/90"
                >
                  Forgot password?
                </a>
              </div>
            </div>

            <div>
              <button
                type="submit"
                className={cn(buttonVariants({ variant: "default" }), "w-full")}
              >
                Iniciar Session
              </button>
            </div>
          </form>

          <div>
            <div className="relative mt-10">
              <div
                className="absolute inset-0 flex items-center"
                aria-hidden="true"
              >
                <div className="w-full border-t border-border"></div>
              </div>
              <div className="relative flex justify-center text-sm font-medium leading-6">
                <span className="bg-background px-6">Or continue with</span>
              </div>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-4">
              <button
                value="github"
                name="provider"
                type="submit"
                className={cn(
                  buttonVariants({ variant: "secondary" }),
                  "w-full flex justify-center"
                )}
              >
                <Icons.Google className="fill-foreground h-5 w-5" />
              </button>

              <form action="/api/auth/login" method="get">
                <button
                  value="github"
                  name="provider"
                  type="submit"
                  className={cn(
                    buttonVariants({ variant: "secondary" }),
                    "w-full flex justify-center"
                  )}
                >
                  <Icons.GitHub className="h-5 w-5 text-foreground" />
                </button>
              </form>
            </div>
          </div>

          <p className="mt-10 text-center text-sm text-muted-foreground">
            Not a member yet?
            <a
              href="/register"
              className="font-semibold leading-6 text-primary hover:text-primary/90"
            >
              Sign up here!
            </a>
          </p>
        </div>
      </div>
    </div>
  );
};
