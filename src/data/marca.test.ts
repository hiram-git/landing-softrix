import { describe, expect, test } from "bun:test";
import { enMarca, marcaDe } from "./marca";

const u = (ruta: string) => new URL(ruta, "https://landing.rcgpty.com");

describe("marcaDe", () => {
  test("decide por la ruta, también compilada a .html", () => {
    for (const r of ["/rc-group", "/rc-group.html", "/rc-group/rrhh", "/rc-group/rrhh.html"]) {
      expect(marcaDe(u(r))).toBe("rcgroup");
    }
    for (const r of ["/", "/index.html", "/softrix/rrhh.html", "/rc-groupx", "/iniciar-sesion"]) {
      expect(marcaDe(u(r))).toBe("softrix");
    }
  });
});

describe("enMarca", () => {
  test("en RC Group lleva cada enlace interno a su equivalente", () => {
    const rc = u("/rc-group/facturacion.html");
    expect(enMarca(rc, "/softrix/smartgate")).toBe("/rc-group/smartgate");
    expect(enMarca(rc, "/")).toBe("/rc-group");
    expect(enMarca(rc, "/#demo")).toBe("/rc-group#demo");
    expect(enMarca(rc, "/?interes=Equipos#demo")).toBe("/rc-group?interes=Equipos#demo");
    expect(enMarca(rc, "/iniciar-sesion")).toBe("/rc-group/iniciar-sesion");
    expect(enMarca(rc, "#demo")).toBe("#demo");
    expect(enMarca(rc, "https://wa.me/50761966047")).toBe("https://wa.me/50761966047");
  });

  test("en RCG Softrix no toca nada", () => {
    expect(enMarca(u("/"), "/softrix/rrhh")).toBe("/softrix/rrhh");
    expect(enMarca(u("/softrix/rrhh.html"), "/#demo")).toBe("/#demo");
  });
});
