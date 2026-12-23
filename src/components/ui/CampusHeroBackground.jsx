import campusStudentBanner from '../../assets/img/home-campus-student.png';

export function CampusHeroBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 bg-cover bg-right"
      style={{
        backgroundImage: `linear-gradient(90deg, rgba(255, 255, 255, 0.52) 0%, rgba(255, 255, 255, 0.3) 48%, rgba(255, 255, 255, 0.04) 100%), url(${campusStudentBanner})`,
        backgroundPosition: 'center 30%',
      }}
    />
  );
}
