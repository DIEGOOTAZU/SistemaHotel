package pe.edu.untels.demoupdate.serviceinterfaces;

import pe.edu.untels.demoupdate.entities.Reserva;
import java.util.List;

public interface IReservaService {

    public List<Reserva> listar();

    public Reserva listarId(int id);

    public void insertar(Reserva reserva);

    public void eliminar(int id);

    boolean existeReservaPorHabitacion(int idHabitacion);
}