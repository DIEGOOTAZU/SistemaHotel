package pe.edu.untels.demoupdate.serviceinterfaces;

import pe.edu.untels.demoupdate.entities.Habitacion;

import java.util.List;

public interface IHabitacionService {
    public List<Habitacion> listar();
    public Habitacion listarId(int id);

    public void insertar(Habitacion habitacion);
    public void eliminar(int id);
}
