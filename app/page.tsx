import Link from "next/link";
import { Button, Card } from "@heroui/react";

export default function Home() {
  return (
    <section className="flex items-center justify-center py-8 md:py-10">
        <Card className="md:flex-row">
          {/* Imagen */}
          <div className="relative h-56 w-full overflow-hidden md:h-auto md:w-1/2">
            <img
              src="https://img.freepik.com/vector-premium/ilustracion-logotipo-cocina-fondo-solido_852896-5158.jpg"
              alt="Bienvenida"
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
          </div>

          {/* Texto */}
          <div className="flex flex-1 flex-col justify-center gap-4 p-6 md:p-10">
            <span className="text-sm font-semibold uppercase tracking-widest text-muted">
              Recetario en línea
            </span>

            <h1 className="text-3xl font-bold md:text-4xl">
              Cocina algo delicioso hoy
            </h1>

            <p className="text-muted">
              Explora recetas de distintos países, con sus ingredientes,
              técnicas y el paso a paso para prepararlas.
            </p>

            <Button>
              <Link href="/recetas">
                Ver las recetas
              </Link>
            </Button>

          </div>
        </Card>
    </section>
  );
}