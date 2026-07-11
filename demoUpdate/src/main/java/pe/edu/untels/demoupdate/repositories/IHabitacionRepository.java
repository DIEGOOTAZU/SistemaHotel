package pe.edu.untels.demoupdate.repositories;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import pe.edu.untels.demoupdate.entities.Habitacion;
@Repository
public interface IHabitacionRepository extends JpaRepository<Habitacion,Integer > {
}
