import { Request, Response } from "express";
import { seedUsers } from "../data/seed";

export function getHome(req: Request, res: Response) {
  const q = (req.query.q ?? "").toString();
  let error: string | undefined;
  if (q === "invalid") {
    error = "Invalid username or password";
  } else if (q === "need-login") {
    error = "Please log in to continue";
  }
  res.render("index", { error });
}

export function postLogin(req: Request, res: Response) {
  const username = (req.body.username ?? "").toString().trim();
  const password = (req.body.password ?? "").toString();
  const user = seedUsers.find(
    (u) => u.username === username && u.password === password
  );
  if (!user) return res.redirect("/?q=invalid");
  req.session.userId = user.id;
  req.session.username = user.username;
  res.redirect("/todos");
}

export function postLogout(req: Request, res: Response) {
  req.session.destroy(() => res.redirect("/"));
}
