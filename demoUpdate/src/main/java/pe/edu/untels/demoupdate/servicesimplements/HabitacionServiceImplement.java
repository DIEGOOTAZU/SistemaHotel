package pe.edu.untels.demoupdate.servicesimplements;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import pe.edu.untels.demoupdate.entities.Habitacion;
import pe.edu.untels.demoupdate.repositories.IHabitacionRepository;
import pe.edu.untels.demoupdate.serviceinterfaces.IHabitacionService;
import java.util.Optional;

import java.util.List;
@Service
public class HabitacionServiceImplement implements IHabitacionService {

    @Autowired
    private IHabitacionRepository habitacionRepository;

    @Override
    public List<Habitacion> listar() {
        return habitacionRepository.findAll();
    }
    @Override
    public void insertar(Habitacion habitacion) {
        habitacionRepository.save(habitacion);
    }

    @Override
    public Habitacion listarId(int id) {

        Optional<Habitacion> h = habitacionRepository.findById(id);

        return h.orElse(new Habitacion());
    }


    @Override
    public void eliminar(int id) {

        habitacionRepository.deleteById(id);
    }


}
