-- Database/Scripts/SetupDatabase.sql
IF EXISTS (SELECT name FROM sys.databases WHERE name = 'CRUDDemoDB')
BEGIN
    ALTER DATABASE CRUDDemoDB SET SINGLE_USER WITH ROLLBACK IMMEDIATE;
    DROP DATABASE CRUDDemoDB;
    PRINT 'Base de datos anterior eliminada.';
END
GO

CREATE DATABASE CRUDDemoDB;
GO

USE CRUDDemoDB;
GO

-- Create Productos table
CREATE TABLE Productos (
    Id INT PRIMARY KEY IDENTITY(1,1),
    Nombre NVARCHAR(100) NOT NULL,
    Descripcion NVARCHAR(500) NOT NULL,
    Precio DECIMAL(18,2) NOT NULL CHECK (Precio > 0),
    Stock INT NOT NULL CHECK (Stock >= 0),
    FechaCreacion DATETIME2 NOT NULL DEFAULT GETUTCDATE(),
    FechaActualizacion DATETIME2 NULL,
    Activo BIT NOT NULL DEFAULT 1
);
GO

-- Insert sample data
INSERT INTO Productos (Nombre, Descripcion, Precio, Stock) VALUES
('Laptop HP EliteBook 840 G9', 'Laptop empresarial Intel Core i7, 16GB RAM, 512GB SSD', 1299.99, 25),
('Mouse Logitech MX Master 3', 'Mouse inalámbrico avanzado para productividad', 99.99, 50),
('Teclado Mecánico Keychron K8', 'Teclado Bluetooth/USB con switches Gateron Brown', 89.99, 30);
GO
