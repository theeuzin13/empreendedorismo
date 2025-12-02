import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Employee } from '../types';
import { storage } from '../utils/storage';
import { ArrowLeftIcon, PlusIcon, EditIcon, TrashIcon } from 'lucide-react';
import { deleteEmployee, fetchEmployees, registerEmployee, updateEmployee } from '../services/employee.service';
export function ManageEmployees() {
  const navigate = useNavigate();
  const [employees, setEmployees] = useState<any>([]);
  const [isAdding, setIsAdding] = useState(false);
  const [editingEmployee, setEditingEmployee] = useState<Employee | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    password: '',
    color: '#3b82f6'
  });
  useEffect(() => {
    const fetchAndSetEmployees = async () => {
      const fetchedEmployees = await fetchEmployees();
      setEmployees(fetchedEmployees);
    };
    fetchAndSetEmployees();
  }, []);
  const loadEmployees = () => {
    setEmployees(storage.getEmployees());
  };
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingEmployee) {
      storage.updateEmployee({
        ...editingEmployee,
        ...formData
      });
      updateEmployee(editingEmployee.id, {username: formData.name, password: formData.password, color: formData.color});
    } else {
      const newEmployee: Employee = {
        id: Date.now().toString(),
        username: formData.name,
        password: formData.password,
        color: formData.color
      };
      registerEmployee(formData.name, newEmployee.password, formData.color);
      storage.addEmployee(newEmployee);
    }
    window.location.reload();
  };
  const handleDelete = (id: string) => {
    if (window.confirm('Tem certeza que deseja excluir este funcionário?')) {
      storage.deleteEmployee(id);
      loadEmployees();
      deleteEmployee(id);
    }
  };
  const handleEdit = (employee: Employee) => {
    setEditingEmployee(employee);
    setFormData({
      name: employee.username,
      password: employee.password || '',
      color: employee.color
    });
    setIsAdding(true);
  };
  const resetForm = () => {
    setFormData({
      name: '',
      password: '',
      color: '#3b82f6'
    });
    setIsAdding(false);
    setEditingEmployee(null);
  };
  const colors = ['#3b82f6', '#10b981', '#f59e0b', '#8b5cf6', '#ef4444', '#06b6d4', '#ec4899'];
  return <div className="min-h-screen bg-gray-50">
      <div className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center gap-4">
            <button onClick={() => navigate('/admin')} className="p-2 rounded-lg hover:bg-gray-100">
              <ArrowLeftIcon className="w-5 h-5" />
            </button>
            <div>
              <h1 className="text-xl font-bold text-gray-800">
                Gerenciar Funcionários
              </h1>
              <p className="text-sm text-gray-600">
                Adicione ou edite funcionários
              </p>
            </div>
          </div>
        </div>
      </div>
      <div className="max-w-4xl mx-auto p-4">
        {!isAdding ? <>
            <button onClick={() => setIsAdding(true)} className="mb-6 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium flex items-center gap-2">
              <PlusIcon className="w-5 h-5" />
              Adicionar Funcionário
            </button>
            <div className="space-y-3">
              {employees.map(employee => <div key={employee.id} className="bg-white rounded-lg p-4 shadow-sm border-l-4 flex items-center justify-between" style={{
            borderLeftColor: employee.color
          }}>
                  <div>
                    <h3 className="font-semibold text-gray-800">
                      {employee.username}
                    </h3>
                    <p className="text-sm text-gray-600">
                      Senha: {employee.password}
                    </p>
                  </div>
                  <div className="flex gap-2">
                    <button onClick={() => handleEdit(employee)} className="p-2 hover:bg-blue-50 rounded-lg text-blue-600">
                      <EditIcon className="w-5 h-5" />
                    </button>
                    <button onClick={() => handleDelete(employee.id)} className="p-2 hover:bg-red-50 rounded-lg text-red-600">
                      <TrashIcon className="w-5 h-5" />
                    </button>
                  </div>
                </div>)}
            </div>
          </> : <div className="bg-white rounded-xl shadow-md p-6">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">
              {editingEmployee ? 'Editar' : 'Adicionar'} Funcionário
            </h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Nome
                </label>
                <input type="text" required value={formData.name} onChange={e => setFormData({
              ...formData,
              name: e.target.value
            })} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Senha
                </label>
                <input type="text" required value={formData.password} onChange={e => setFormData({
              ...formData,
              password: e.target.value
            })} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Cor
                </label>
                <div className="flex gap-2">
                  {colors.map(color => <button key={color} type="button" onClick={() => setFormData({
                ...formData,
                color
              })} className={`w-10 h-10 rounded-full border-2 ${formData.color === color ? 'border-gray-800' : 'border-gray-300'}`} style={{
                backgroundColor: color
              }} />)}
                </div>
              </div>
              <div className="flex gap-2 pt-4">
                <button type="button" onClick={resetForm} className="flex-1 py-2 px-4 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 font-medium">
                  Cancelar
                </button>
                <button type="submit" className="flex-1 py-2 px-4 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium">
                  {editingEmployee ? 'Atualizar' : 'Adicionar'}
                </button>
              </div>
            </form>
          </div>}
      </div>
    </div>;
}