package pe.edu.untels.demoupdate.servicesimplements;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import pe.edu.untels.demoupdate.entities.Reserva;
import pe.edu.untels.demoupdate.repositories.IReservaRepository;
import pe.edu.untels.demoupdate.serviceinterfaces.IReservaService;

import java.util.List;

@Service
public class ReservaServiceImpl implements IReservaService {

    @Autowired
    private IReservaRepository rR;

    @Override
    public List<Reserva> listar() {
        return rR.findAll();
    }

    @Override
    public Reserva listarId(int id) {
        return rR.findById(id).orElse(new Reserva());
    }

    @Override
    public void insertar(Reserva reserva) {
        rR.save(reserva);
    }

    @Override
    public void eliminar(int id) {
        rR.deleteById(id);
    }

    @Override
    public boolean existeReservaPorHabitacion(
            int idHabitacion
    ) {
        return rR.existsByHabitacion_IdHabitacion(
                idHabitacion
        );
    }
}