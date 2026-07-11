package pe.edu.untels.demoupdate.controllers;

import org.modelmapper.ModelMapper;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

import pe.edu.untels.demoupdate.dtos.ReservaDTO;
import pe.edu.untels.demoupdate.entities.Habitacion;
import pe.edu.untels.demoupdate.entities.Reserva;
import pe.edu.untels.demoupdate.serviceinterfaces.IHabitacionService;
import pe.edu.untels.demoupdate.serviceinterfaces.IReservaService;

import java.util.List;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/reservas")
@CrossOrigin(origins = "http://localhost:4200")
public class ReservaController {

    @Autowired
    private IReservaService rS;

    @Autowired
    private IHabitacionService hS;

    @GetMapping("/listar")
    public List<ReservaDTO> listar() {

        return rS.listar().stream().map(reserva -> {

            ModelMapper mapper = new ModelMapper();

            ReservaDTO dto =
                    mapper.map(reserva, ReservaDTO.class);

            dto.setIdHabitacion(
                    reserva.getHabitacion().getIdHabitacion()
            );

            return dto;

        }).collect(Collectors.toList());
    }

    @GetMapping("/listar-id/{id}")
    public ReservaDTO listarId(
            @PathVariable("id") int id
    ) {

        Reserva reserva = rS.listarId(id);

        if (reserva.getIdReserva() == 0) {
            throw new ResponseStatusException(
                    HttpStatus.NOT_FOUND,
                    "La reserva no existe"
            );
        }

        ModelMapper mapper = new ModelMapper();

        ReservaDTO dto =
                mapper.map(reserva, ReservaDTO.class);

        dto.setIdHabitacion(
                reserva.getHabitacion().getIdHabitacion()
        );

        return dto;
    }

    @Transactional
    @PostMapping("/registrar")
    public void registrar(
            @RequestBody ReservaDTO dto
    ) {

        Habitacion habitacion =
                hS.listarId(dto.getIdHabitacion());

        if (habitacion.getIdHabitacion() == 0) {
            throw new ResponseStatusException(
                    HttpStatus.NOT_FOUND,
                    "La habitación no existe"
            );
        }

        if (!habitacion.isEstadoHabitacion()) {
            throw new ResponseStatusException(
                    HttpStatus.CONFLICT,
                    "La habitación ya está ocupada"
            );
        }

        ModelMapper mapper = new ModelMapper();

        Reserva reserva =
                mapper.map(dto, Reserva.class);

        reserva.setHabitacion(habitacion);

        rS.insertar(reserva);

        habitacion.setEstadoHabitacion(false);
        hS.insertar(habitacion);
    }

    @Transactional
    @DeleteMapping("/eliminar/{id}")
    public void eliminar(
            @PathVariable("id") int id
    ) {

        Reserva reserva = rS.listarId(id);

        if (reserva.getIdReserva() == 0) {
            throw new ResponseStatusException(
                    HttpStatus.NOT_FOUND,
                    "La reserva no existe"
            );
        }

        int idHabitacion =
                reserva.getHabitacion().getIdHabitacion();

        rS.eliminar(id);

        /*
         * Después de eliminar, verificamos si todavía
         * queda alguna reserva relacionada con la habitación.
         */
        boolean tieneOtraReserva =
                rS.existeReservaPorHabitacion(idHabitacion);

        Habitacion habitacion =
                hS.listarId(idHabitacion);

        /*
         * Si todavía tiene una reserva, permanece ocupada.
         * Si ya no tiene reservas, vuelve a disponible.
         */
        habitacion.setEstadoHabitacion(
                !tieneOtraReserva
        );

        hS.insertar(habitacion);
    }
}