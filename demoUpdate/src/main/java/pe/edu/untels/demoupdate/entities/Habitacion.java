package pe.edu.untels.demoupdate.entities;

import jakarta.persistence.*;

//ORM
@Entity
@Table(name = "Habitacion")
public class Habitacion {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int idHabitacion;

    @Column(name = "numeroHabitacion",nullable = false)
    private int numeroHabitacion;

    @Column(name = "tipoHabitacion",nullable = false,length = 30)
    private String tipoHabitacion;

    @Column(name = "pisoHabitacion",nullable = false)
    private int pisoHabitacion;

    @Column(name = "precioHabitacion",nullable = false)
    private float precioHabitacion;

    @Column(name = "estadoHabitacion",nullable = false)
    private  boolean estadoHabitacion;

    public Habitacion() {
    }

    public Habitacion(int idHabitacion, int numeroHabitacion, String tipoHabitacion, int pisoHabitacion, float precioHabitacion, boolean estadoHabitacion) {
        this.idHabitacion = idHabitacion;
        this.numeroHabitacion = numeroHabitacion;
        this.tipoHabitacion = tipoHabitacion;
        this.pisoHabitacion = pisoHabitacion;
        this.precioHabitacion = precioHabitacion;
        this.estadoHabitacion = estadoHabitacion;
    }

    public int getIdHabitacion() {
        return idHabitacion;
    }

    public void setIdHabitacion(int idHabitacion) {
        this.idHabitacion = idHabitacion;
    }

    public int getNumeroHabitacion() {
        return numeroHabitacion;
    }

    public void setNumeroHabitacion(int numeroHabitacion) {
        this.numeroHabitacion = numeroHabitacion;
    }

    public String getTipoHabitacion() {
        return tipoHabitacion;
    }

    public void setTipoHabitacion(String tipoHabitacion) {
        this.tipoHabitacion = tipoHabitacion;
    }

    public int getPisoHabitacion() {
        return pisoHabitacion;
    }

    public void setPisoHabitacion(int pisoHabitacion) {
        this.pisoHabitacion = pisoHabitacion;
    }

    public float getPrecioHabitacion() {
        return precioHabitacion;
    }

    public void setPrecioHabitacion(float precioHabitacion) {
        this.precioHabitacion = precioHabitacion;
    }

    public boolean isEstadoHabitacion() {
        return estadoHabitacion;
    }

    public void setEstadoHabitacion(boolean estadoHabitacion) {
        this.estadoHabitacion = estadoHabitacion;
    }
}
