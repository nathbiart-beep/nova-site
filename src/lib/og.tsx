import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import path from "node:path";

export const ogSize = { width: 1200, height: 630 };

const MINT = "#eef6ee";
const GREEN = "#55ff22";
const INK = "#111111";

/** Wordmark « nova » (nouvelle DA) : lettres noires, O vert. */
const LOGO_SRC = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9Ii00MCAtNjAzIDI0OTUgNjYwIj48ZyB0cmFuc2Zvcm09InNjYWxlKDEsLTEpIj4KPHBhdGggdHJhbnNmb3JtPSJ0cmFuc2xhdGUoLTUwLjAsMCkiIGQ9Ik01MCAwVjU0N0gyNjVWMzg3TDIyMiA0MzNRMjU0IDQ5NSAzMDguNSA1MjYuMFEzNjMgNTU3IDQzMCA1NTdRNDkzIDU1NyA1NDQuMCA1MzEuNVE1OTUgNTA2IDYyNC41IDQ1Mi4wUTY1NCAzOTggNjU0IDMxMlYwSDQyOFYyNzNRNDI4IDMyNCA0MTAuMCAzNDUuNVEzOTIgMzY3IDM2MSAzNjdRMzM4IDM2NyAzMTguNSAzNTYuNVEyOTkgMzQ2IDI4Ny41IDMyMi4wUTI3NiAyOTggMjc2IDI1N1YwWiIgZmlsbD0iIzExMTExMSIvPgo8cGF0aCB0cmFuc2Zvcm09InRyYW5zbGF0ZSgxMTk4LjUsMCkiIGQ9Ik0yMDUgMCAtMTUgNTQ3SDIxN0wzODQgMTAzSDI2N0w0NDUgNTQ3SDY1OUw0MzkgMFoiIGZpbGw9IiMxMTExMTEiLz4KPHBhdGggdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMTgyMy41LDApIiBkPSJNMzgxIDBWOTdMMzY1IDEyM1YzMDdRMzY1IDM0NyAzNDAuNSAzNjguMFEzMTYgMzg5IDI2MSAzODlRMjI0IDM4OSAxODYuMCAzNzcuNVExNDggMzY2IDEyMSAzNDZMNDkgNDk1UTk3IDUyNSAxNjQuMCA1NDEuMFEyMzEgNTU3IDI5NSA1NTdRNDM2IDU1NyA1MTMuNSA0OTQuMFE1OTEgNDMxIDU5MSAyOTRWMFpNMjI2IC0xMFExNTkgLTEwIDExNC4wIDEzLjBRNjkgMzYgNDYuMCA3NC41UTIzIDExMyAyMyAxNjBRMjMgMjEzIDUwLjAgMjUwLjBRNzcgMjg3IDEzMi41IDMwNi4wUTE4OCAzMjUgMjczIDMyNUgzODdWMjE2SDMwOVEyNzMgMjE2IDI1Ni41IDIwNC41UTI0MCAxOTMgMjQwIDE3MFEyNDAgMTUxIDI1NC41IDEzOC41UTI2OSAxMjYgMjk0IDEyNlEzMTcgMTI2IDMzNi41IDEzOC41UTM1NiAxNTEgMzY1IDE3OEwzOTQgMTExUTM4MSA1MCAzMzkuMCAyMC4wUTI5NyAtMTAgMjI2IC0xMFoiIGZpbGw9IiMxMTExMTEiLz4KPHBhdGggdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMjIsMCkiIGZpbGwtcnVsZT0iZXZlbm9kZCIgZD0iTTYzNi44IDI3My41IEEyODkuOSAyODkuOSAwIDEgMCAxMjE2LjYgMjczLjUgQTI4OS45IDI4OS45IDAgMSAwIDYzNi44IDI3My41IFogTTExMzUuNSAyNzMuNSBMMTEzNS4yIDI3My41IEwxMTM0LjUgMjczLjUgTDExMzMuNCAyNzMuNCBMMTEzMS44IDI3My40IEwxMTI5LjggMjczLjIgTDExMjcuMyAyNzMuMCBMMTEyNC40IDI3Mi42IEwxMTIxLjEgMjcyLjIgTDExMTcuNCAyNzEuNiBMMTExMy40IDI3MC44IEwxMTA5LjAgMjY5LjkgTDExMDQuMyAyNjguOCBMMTA5OS4zIDI2Ny40IEwxMDk0LjAgMjY1LjkgTDEwODguNCAyNjQuMSBMMTA4Mi43IDI2Mi4wIEwxMDc2LjcgMjU5LjcgTDEwNzAuNiAyNTcuMiBMMTA2NC4zIDI1NC4zIEwxMDU4LjAgMjUxLjIgTDEwNTEuNSAyNDcuOCBMMTA0NS4xIDI0NC4xIEwxMDM4LjYgMjQwLjEgTDEwMzIuMSAyMzUuOSBMMTAyNS43IDIzMS40IEwxMDE5LjMgMjI2LjYgTDEwMTMuMCAyMjEuNiBMMTAwNi44IDIxNi40IEwxMDAwLjggMjEwLjkgTDk5NS4wIDIwNS4zIEw5ODkuMyAxOTkuNCBMOTgzLjggMTkzLjQgTDk3OC42IDE4Ny4yIEw5NzMuNiAxODAuOSBMOTY4LjggMTc0LjYgTDk2NC4zIDE2OC4xIEw5NjAuMSAxNjEuNyBMOTU2LjEgMTU1LjIgTDk1Mi40IDE0OC43IEw5NDkuMCAxNDIuMyBMOTQ1LjkgMTM1LjkgTDk0My4xIDEyOS42IEw5NDAuNSAxMjMuNSBMOTM4LjIgMTE3LjYgTDkzNi4xIDExMS44IEw5MzQuMyAxMDYuMyBMOTMyLjggMTAxLjAgTDkzMS41IDk2LjAgTDkzMC4zIDkxLjIgTDkyOS40IDg2LjkgTDkyOC42IDgyLjggTDkyOC4wIDc5LjEgTDkyNy42IDc1LjggTDkyNy4zIDcyLjkgTDkyNy4wIDcwLjUgTDkyNi45IDY4LjQgTDkyNi44IDY2LjggTDkyNi43IDY1LjcgTDkyNi43IDY1LjAgTDkyNi43IDY0LjggTDkyNi43IDY1LjAgTDkyNi43IDY1LjcgTDkyNi43IDY2LjggTDkyNi42IDY4LjQgTDkyNi40IDcwLjUgTDkyNi4yIDcyLjkgTDkyNS45IDc1LjggTDkyNS40IDc5LjEgTDkyNC44IDgyLjggTDkyNC4xIDg2LjkgTDkyMy4xIDkxLjIgTDkyMi4wIDk2LjAgTDkyMC43IDEwMS4wIEw5MTkuMSAxMDYuMyBMOTE3LjMgMTExLjggTDkxNS4zIDExNy42IEw5MTMuMCAxMjMuNSBMOTEwLjQgMTI5LjYgTDkwNy41IDEzNS45IEw5MDQuNCAxNDIuMyBMOTAxLjAgMTQ4LjcgTDg5Ny4zIDE1NS4yIEw4OTMuNCAxNjEuNyBMODg5LjEgMTY4LjEgTDg4NC42IDE3NC42IEw4NzkuOSAxODAuOSBMODc0LjkgMTg3LjIgTDg2OS42IDE5My40IEw4NjQuMiAxOTkuNCBMODU4LjUgMjA1LjMgTDg1Mi42IDIxMC45IEw4NDYuNiAyMTYuNCBMODQwLjUgMjIxLjYgTDgzNC4yIDIyNi42IEw4MjcuOCAyMzEuNCBMODIxLjQgMjM1LjkgTDgxNC45IDI0MC4xIEw4MDguNCAyNDQuMSBMODAxLjkgMjQ3LjggTDc5NS41IDI1MS4yIEw3ODkuMSAyNTQuMyBMNzgyLjkgMjU3LjIgTDc3Ni44IDI1OS43IEw3NzAuOCAyNjIuMCBMNzY1LjAgMjY0LjEgTDc1OS41IDI2NS45IEw3NTQuMiAyNjcuNCBMNzQ5LjIgMjY4LjggTDc0NC41IDI2OS45IEw3NDAuMSAyNzAuOCBMNzM2LjAgMjcxLjYgTDczMi40IDI3Mi4yIEw3MjkuMSAyNzIuNiBMNzI2LjIgMjczLjAgTDcyMy43IDI3My4yIEw3MjEuNyAyNzMuNCBMNzIwLjEgMjczLjQgTDcxOC45IDI3My41IEw3MTguMiAyNzMuNSBMNzE4LjAgMjczLjUgTDcxOC4yIDI3My41IEw3MTguOSAyNzMuNSBMNzIwLjEgMjczLjYgTDcyMS43IDI3My42IEw3MjMuNyAyNzMuOCBMNzI2LjIgMjc0LjAgTDcyOS4xIDI3NC40IEw3MzIuNCAyNzQuOCBMNzM2LjAgMjc1LjQgTDc0MC4xIDI3Ni4yIEw3NDQuNSAyNzcuMSBMNzQ5LjIgMjc4LjIgTDc1NC4yIDI3OS42IEw3NTkuNSAyODEuMSBMNzY1LjAgMjgyLjkgTDc3MC44IDI4NS4wIEw3NzYuOCAyODcuMyBMNzgyLjkgMjg5LjggTDc4OS4xIDI5Mi43IEw3OTUuNSAyOTUuOCBMODAxLjkgMjk5LjIgTDgwOC40IDMwMi45IEw4MTQuOSAzMDYuOSBMODIxLjQgMzExLjEgTDgyNy44IDMxNS42IEw4MzQuMiAzMjAuNCBMODQwLjUgMzI1LjQgTDg0Ni42IDMzMC42IEw4NTIuNiAzMzYuMSBMODU4LjUgMzQxLjcgTDg2NC4yIDM0Ny42IEw4NjkuNiAzNTMuNiBMODc0LjkgMzU5LjggTDg3OS45IDM2Ni4xIEw4ODQuNiAzNzIuNCBMODg5LjEgMzc4LjkgTDg5My40IDM4NS4zIEw4OTcuMyAzOTEuOCBMOTAxLjAgMzk4LjMgTDkwNC40IDQwNC43IEw5MDcuNSA0MTEuMSBMOTEwLjQgNDE3LjQgTDkxMy4wIDQyMy41IEw5MTUuMyA0MjkuNCBMOTE3LjMgNDM1LjIgTDkxOS4xIDQ0MC43IEw5MjAuNyA0NDYuMCBMOTIyLjAgNDUxLjAgTDkyMy4xIDQ1NS44IEw5MjQuMSA0NjAuMSBMOTI0LjggNDY0LjIgTDkyNS40IDQ2Ny45IEw5MjUuOSA0NzEuMiBMOTI2LjIgNDc0LjEgTDkyNi40IDQ3Ni41IEw5MjYuNiA0NzguNiBMOTI2LjcgNDgwLjIgTDkyNi43IDQ4MS4zIEw5MjYuNyA0ODIuMCBMOTI2LjcgNDgyLjIgTDkyNi43IDQ4Mi4wIEw5MjYuNyA0ODEuMyBMOTI2LjggNDgwLjIgTDkyNi45IDQ3OC42IEw5MjcuMCA0NzYuNSBMOTI3LjMgNDc0LjEgTDkyNy42IDQ3MS4yIEw5MjguMCA0NjcuOSBMOTI4LjYgNDY0LjIgTDkyOS40IDQ2MC4xIEw5MzAuMyA0NTUuOCBMOTMxLjUgNDUxLjAgTDkzMi44IDQ0Ni4wIEw5MzQuMyA0NDAuNyBMOTM2LjEgNDM1LjIgTDkzOC4yIDQyOS40IEw5NDAuNSA0MjMuNSBMOTQzLjEgNDE3LjQgTDk0NS45IDQxMS4xIEw5NDkuMCA0MDQuNyBMOTUyLjQgMzk4LjMgTDk1Ni4xIDM5MS44IEw5NjAuMSAzODUuMyBMOTY0LjMgMzc4LjkgTDk2OC44IDM3Mi40IEw5NzMuNiAzNjYuMSBMOTc4LjYgMzU5LjggTDk4My44IDM1My42IEw5ODkuMyAzNDcuNiBMOTk1LjAgMzQxLjcgTDEwMDAuOCAzMzYuMSBMMTAwNi44IDMzMC42IEwxMDEzLjAgMzI1LjQgTDEwMTkuMyAzMjAuNCBMMTAyNS43IDMxNS42IEwxMDMyLjEgMzExLjEgTDEwMzguNiAzMDYuOSBMMTA0NS4xIDMwMi45IEwxMDUxLjUgMjk5LjIgTDEwNTguMCAyOTUuOCBMMTA2NC4zIDI5Mi43IEwxMDcwLjYgMjg5LjggTDEwNzYuNyAyODcuMyBMMTA4Mi43IDI4NS4wIEwxMDg4LjQgMjgyLjkgTDEwOTQuMCAyODEuMSBMMTA5OS4zIDI3OS42IEwxMTA0LjMgMjc4LjIgTDExMDkuMCAyNzcuMSBMMTExMy40IDI3Ni4yIEwxMTE3LjQgMjc1LjQgTDExMjEuMSAyNzQuOCBMMTEyNC40IDI3NC40IEwxMTI3LjMgMjc0LjAgTDExMjkuOCAyNzMuOCBMMTEzMS44IDI3My42IEwxMTMzLjQgMjczLjYgTDExMzQuNSAyNzMuNSBMMTEzNS4yIDI3My41IFoiIGZpbGw9IiM1NUZGMjIiLz48L2c+PC9zdmc+";

/** Branded share image: mint background, « nova » wordmark, title, small label. */
export async function ogImage({ title, label }: { title: string; label?: string }) {
  const [black, semi] = await Promise.all([
    readFile(path.join(process.cwd(), "src/fonts/montserrat-latin-900-normal.woff")),
    readFile(path.join(process.cwd(), "src/fonts/montserrat-latin-600-normal.woff")),
  ]);
  const fontSize = title.length > 70 ? 54 : title.length > 40 ? 66 : 80;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          background: MINT,
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          fontFamily: "Montserrat",
          color: INK,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <img src={LOGO_SRC} width={302} height={80} alt="" />
          {label ? (
            <div
              style={{
                display: "flex",
                background: GREEN,
                borderRadius: 999,
                padding: "12px 28px",
                fontSize: 28,
                fontWeight: 900,
                textTransform: "uppercase",
              }}
            >
              {label}
            </div>
          ) : null}
        </div>
        <div
          style={{
            display: "flex",
            background: "#ffffff",
            borderRadius: 32,
            padding: "40px 48px",
            boxShadow: `14px 14px 0 ${GREEN}`,
            border: `3px solid ${INK}`,
            fontSize,
            fontWeight: 900,
            lineHeight: 1.08,
            letterSpacing: -1,
          }}
        >
          {title}
        </div>
        <div style={{ display: "flex", fontSize: 28, fontWeight: 600 }}>Bruxelles · Namur · Louvain-la-Neuve · @novastudent.be</div>
      </div>
    ),
    {
      ...ogSize,
      fonts: [
        { name: "Montserrat", data: black, weight: 900, style: "normal" },
        { name: "Montserrat", data: semi, weight: 600, style: "normal" },
      ],
    },
  );
}
