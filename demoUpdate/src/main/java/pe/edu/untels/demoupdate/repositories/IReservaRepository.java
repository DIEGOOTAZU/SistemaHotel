package pe.edu.untels.demoupdate.repositories;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import pe.edu.untels.demoupdate.entities.Reserva;

@Repository
public interface IReservaRepository
        extends JpaRepository<Reserva, Integer> {

    boolean existsByHabitacion_IdHabitacion(
            int idHabitacion
    );
}