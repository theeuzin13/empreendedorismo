import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Employee, User } from '../types';
import { storage } from '../utils/storage';
import { UserIcon, ShieldIcon, LockIcon } from 'lucide-react';
export function Login() {
  const navigate = useNavigate();
  const employees = storage.getEmployees();
  const [loginMode, setLoginMode] = useState<'employee' | 'admin'>('employee');
  const [selectedEmployee, setSelectedEmployee] = useState<Employee | null>(null);
  const [password, setPassword] = useState('');
  const [adminUsername, setAdminUsername] = useState('');
  const [adminPassword, setAdminPassword] = useState('');
  const [error, setError] = useState('');
  const handleEmployeeSelect = (employee: Employee) => {
    setSelectedEmployee(employee);
    setPassword('');
    setError('');
  };
  const handleEmployeeLogin = () => {
    if (!selectedEmployee) return;
    const verified = storage.verifyEmployee(selectedEmployee.id, password);
    if (verified) {
      const user: User = {
        id: selectedEmployee.id,
        name: selectedEmployee.name,
        role: 'employee',
        employeeId: selectedEmployee.id
      };
      storage.setCurrentUser(user);
      navigate('/sales');
    } else {
      setError('Senha incorreta');
    }
  };
  const handleAdminLogin = () => {
    if (storage.verifyAdmin(adminUsername, adminPassword)) {
      const user: User = {
        id: 'admin',
        name: 'Administrador',
        role: 'admin'
      };
      storage.setCurrentUser(user);
      navigate('/admin');
    } else {
      setError('Usuário ou senha incorretos');
    }
  };
  return <div className="min-h-screen bg-gradient-to-br from-blue-50 to-green-50 p-4">
      <div className="max-w-md mx-auto pt-12">
        <div className="text-center mb-8">
          <div className="text-6xl mb-4">🍔</div>
          <h1 className="text-3xl font-bold text-gray-800 mb-2">
            Água na Boca IF
          </h1>
          <p className="text-gray-600">Sistema de Vendas</p>
        </div>
        <div className="flex gap-2 mb-6">
          <button onClick={() => {
          setLoginMode('employee');
          setError('');
          setSelectedEmployee(null);
        }} className={`flex-1 py-3 rounded-lg font-semibold transition-colors ${loginMode === 'employee' ? 'bg-blue-600 text-white' : 'bg-white text-gray-700 hover:bg-gray-100'}`}>
            <UserIcon className="w-5 h-5 inline mr-2" />
            Funcionário
          </button>
          <button onClick={() => {
          setLoginMode('admin');
          setError('');
          setSelectedEmployee(null);
        }} className={`flex-1 py-3 rounded-lg font-semibold transition-colors ${loginMode === 'admin' ? 'bg-blue-600 text-white' : 'bg-white text-gray-700 hover:bg-gray-100'}`}>
            <ShieldIcon className="w-5 h-5 inline mr-2" />
            Administrador
          </button>
        </div>
        <div className="bg-white rounded-xl shadow-lg p-6">
          {loginMode === 'employee' ? <>
              {!selectedEmployee ? <>
                  <h2 className="text-xl font-semibold text-gray-800 mb-4 flex items-center gap-2">
                    <UserIcon className="w-5 h-5" />
                    Selecione seu nome
                  </h2>
                  <div className="space-y-3">
                    {employees.map(employee => <button key={employee.id} onClick={() => handleEmployeeSelect(employee)} className="w-full p-4 rounded-lg border-2 border-gray-200 hover:border-blue-500 hover:bg-blue-50 transition-all duration-200 text-left" style={{
                borderLeftWidth: '6px',
                borderLeftColor: employee.color
              }}>
                        <span className="font-semibold text-gray-800">
                          {employee.name}
                        </span>
                      </button>)}
                  </div>
                </> : <>
                  <h2 className="text-xl font-semibold text-gray-800 mb-4">
                    Olá, {selectedEmployee.name}
                  </h2>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Digite sua senha
                      </label>
                      <input type="password" value={password} onChange={e => setPassword(e.target.value)} onKeyPress={e => e.key === 'Enter' && handleEmployeeLogin()} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent" placeholder="Senha" />
                    </div>
                    {error && <p className="text-red-600 text-sm">{error}</p>}
                    <div className="flex gap-2">
                      <button onClick={() => setSelectedEmployee(null)} className="flex-1 py-2 px-4 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 font-medium">
                        Voltar
                      </button>
                      <button onClick={handleEmployeeLogin} className="flex-1 py-2 px-4 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium">
                        Entrar
                      </button>
                    </div>
                  </div>
                </>}
            </> : <>
              <h2 className="text-xl font-semibold text-gray-800 mb-4 flex items-center gap-2">
                <ShieldIcon className="w-5 h-5" />
                Login de Administrador
              </h2>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Usuário
                  </label>
                  <input type="text" value={adminUsername} onChange={e => setAdminUsername(e.target.value)} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent" placeholder="admin" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Senha
                  </label>
                  <input type="password" value={adminPassword} onChange={e => setAdminPassword(e.target.value)} onKeyPress={e => e.key === 'Enter' && handleAdminLogin()} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent" placeholder="Senha" />
                </div>
                {error && <p className="text-red-600 text-sm">{error}</p>}
                <button onClick={handleAdminLogin} className="w-full py-2 px-4 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium">
                  Entrar como Admin
                </button>
              </div>
            </>}
        </div>
        <div className="text-center mt-6">
          <button onClick={() => navigate('/history')} className="text-blue-600 hover:text-blue-700 font-medium">
            Ver relatório de vendas
          </button>
        </div>
      </div>
    </div>;
}