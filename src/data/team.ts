/**
 * Equipo de Altaria Lights. Solo nombre y área: nada de biografías ni
 * años de experiencia que no nos hayan dado.
 *
 * `photo` es opcional: quien no tiene foto aún sale con sus iniciales.
 * Para añadir una, dejarla en public/media/equipo/<slug>-240.webp y
 * <slug>-480.webp (cuadradas) y poner aquí la ruta base.
 */
export type TeamMember = {
  name: string;
  /** Apellido, si lo tenemos. Va al schema y al pie de la foto. */
  surname?: string;
  role: string;
  /** Ruta base sin el sufijo de tamaño, p. ej. /media/equipo/martin-camarero */
  photo?: string;
  /** Icono del área en la tarjeta del equipo. */
  icon: TeamIcon;
};

export type TeamIcon = 'compass' | 'layout' | 'shield' | 'megaphone' | 'handshake';

export const team: readonly TeamMember[] = [
  { name: 'Martín', surname: 'Camarero', role: 'Fundador y CEO', photo: '/media/equipo/martin-camarero', icon: 'compass' },
  { name: 'Marcos', surname: 'Escudero', role: 'Diseño y desarrollo frontend', icon: 'layout' },
  { name: 'Diego', surname: 'Ruano', role: 'Arquitectura backend y ciberseguridad', icon: 'shield' },
  { name: 'Daniel', surname: 'Gámez', role: 'Publicidad y marketing', icon: 'megaphone' },
  { name: 'Guillermo', surname: 'Zamorano', role: 'Atención al cliente, legal y dirección ejecutiva', icon: 'handshake' },
];

export const founder = team[0];

export const fullName = (member: TeamMember) => [member.name, member.surname].filter(Boolean).join(' ');
