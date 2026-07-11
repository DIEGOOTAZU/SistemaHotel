package pe.edu.untels.demoupdate.controllers;

import org.modelmapper.ModelMapper;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import pe.edu.untels.demoupdate.dtos.HabitacionDTO;
import pe.edu.untels.demoupdate.serviceinterfaces.IHabitacionService;
import pe.edu.untels.demoupdate.entities.Habitacion;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.bind.annotation.GetMapping;
import java.util.List;
import java.util.stream.Collectors;
import org.springframework.web.bind.annotation.*;


@RestController
@RequestMapping("/habitaciones-untels")
@CrossOrigin(origins = {
        "http://localhost:4200",
        "http://localhost:6266"
})
public class HabitacionController {


    @Autowired
    private IHabitacionService hS;

    @GetMapping("/listar-habitaciones")
    public List<HabitacionDTO> listar() {
        return hS.listar().stream().map(x -> {
            ModelMapper m = new ModelMapper();
            return m.map(x, HabitacionDTO.class);
        }).collect(Collectors.toList());
    }


    @PostMapping("/registrar")
    public void registrar(@RequestBody HabitacionDTO dto) {

        ModelMapper m = new ModelMapper();

        Habitacion h = m.map(dto, Habitacion.class);

        hS.insertar(h);
    }

    @GetMapping("/listar-id/{id}")
    public HabitacionDTO listarId(@PathVariable("id") int id) {

        ModelMapper m = new ModelMapper();

        HabitacionDTO dto = m.map(hS.listarId(id), HabitacionDTO.class);

        return dto;
    }

    @PutMapping("/modificar")
    public void modificar(@RequestBody HabitacionDTO dto) {

        ModelMapper m = new ModelMapper();

        Habitacion h = m.map(dto, Habitacion.class);

        hS.insertar(h);
    }

    @DeleteMapping("/eliminar/{id}")
    public void eliminar(@PathVariable("id") int id) {

        hS.eliminar(id);
    }


}
