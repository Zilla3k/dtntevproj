using System.ComponentModel.DataAnnotations;

public class Employee
{
  [Key]
  public Guid EmployeeId { get; private set; }

  [Required]
  [MaxLength(100)]
  public string EmployeeName { get; private set; }

  public byte[]? EmployeePic { get; set; }

  [Required]
  [MaxLength(9)]
  public string EmployeeDoc { get; private set; }

  [Required]
  public int DepartmentId { get; private set; }

  public Employee(string employeeName, byte[]? employeePic, string employeeDoc, int departmentId)
  {
    this.EmployeeId = Guid.NewGuid();
    this.EmployeeName = employeeName;
    this.EmployeePic = employeePic;
    this.EmployeeDoc = employeeDoc;
    this.DepartmentId = departmentId;
  }

  public void EmployeeUpdate(string? employeeName, byte[]? employeePic, int? departmentId)
  {
    if (employeeName != null)
      this.EmployeeName = employeeName;
    if (employeePic != null)
      this.EmployeePic = employeePic;
    if (departmentId != null)
      this.DepartmentId = departmentId.Value;
  }
}

public class UpdateEmployeeRequest
{
  public string? EmployeeName { get; set; }
  public byte[]? EmployeePic { get; set; }
  public int? DepartmentId { get; set; }
}