import React from 'react';
import { User } from 'lucide-react';

const Node = ({ title, name, role = "", isLeaf = false, highlight = false }: { title: string, name: string, role?: string, isLeaf?: boolean, highlight?: boolean }) => (
  <div className={`flex flex-col items-center bg-white border-2 ${isLeaf ? 'border-blue-100 shadow-sm' : highlight ? 'border-orange-200 shadow-md ring-4 ring-orange-50' : 'border-emerald-100 shadow-md ring-4 ring-emerald-50'} rounded-2xl p-4 w-52 text-center transition-all duration-300 hover:-translate-y-1 hover:shadow-xl relative z-10 group`}>
    <div className={`w-12 h-12 rounded-2xl flex items-center justify-center mb-3 transition-colors ${
        isLeaf ? 'bg-blue-50 text-blue-600 group-hover:bg-blue-600 group-hover:text-white' : 
        highlight ? 'bg-orange-100 text-orange-600 group-hover:bg-orange-500 group-hover:text-white' : 
        'bg-emerald-100 text-emerald-600 group-hover:bg-emerald-600 group-hover:text-white'
    }`}>
      <User size={24} />
    </div>
    <div className={`font-bold text-xs uppercase mb-1 tracking-wider ${highlight ? 'text-orange-800' : 'text-gray-500'}`}>{title}</div>
    <div className="font-bold text-gray-900 text-sm leading-tight">{name}</div>
    {role && <div className="text-xs text-gray-500 mt-1">{role}</div>}
  </div>
);

export const OrgChart: React.FC = () => {
  return (
    <div className="overflow-x-auto pb-12 pt-8 px-4 scrollbar-hide">
      <div className="min-w-[1000px] flex flex-col items-center">
        
        {/* Level 1: Head of Dept */}
        <div className="relative z-20 mb-12">
          <div className="bg-gradient-to-br from-yellow-50 to-amber-50 border-2 border-yellow-200 p-6 rounded-3xl text-center shadow-xl w-80 relative overflow-hidden group hover:scale-105 transition-transform duration-300">
            <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-yellow-400 to-orange-500"></div>
            <h3 className="font-bold text-yellow-900 uppercase text-xs tracking-[0.2em] mb-2">TRƯỞNG PHÒNG HC-NS</h3>
            <p className="text-2xl font-extrabold text-gray-900">Ms. Vũ Thị Hạnh</p>
            <div className="inline-block bg-yellow-100 px-3 py-1 rounded-full text-yellow-800 text-xs font-bold mt-2">Ext: 050</div>
          </div>
          {/* Vertical Line from Root */}
          <div className="absolute top-full left-1/2 w-0.5 h-12 bg-gray-300 -translate-x-1/2"></div>
        </div>

        {/* Level 2 Connector Wrapper */}
        <div className="relative w-full flex justify-center">
            {/* Horizontal Crossbar connecting the stems */}
            <div className="absolute top-0 left-[18%] right-[18%] h-0.5 bg-gray-300 rounded-full"></div>
            
            <div className="flex justify-around w-full max-w-6xl">
                
                {/* Branch Left: Team TD-DT */}
                <div className="flex flex-col items-center relative pt-32">
                   <div className="absolute top-0 left-1/2 w-0.5 h-32 bg-gray-300 -translate-x-1/2"></div>
                   
                   <Node title="Team TĐ - ĐT" name="(2 Nhân sự)" />
                   
                   <div className="w-0.5 h-8 bg-gray-300"></div>
                   <div className="bg-white p-4 rounded-xl border-l-4 border-emerald-500 shadow-md w-56 space-y-2 relative z-10 hover:shadow-lg transition-shadow">
                      <p className="uppercase font-bold text-xs text-emerald-800 tracking-wide mb-2 border-b border-gray-100 pb-2">Tuyển dụng - Đào tạo</p>
                      <ul className="text-sm text-gray-700 space-y-1">
                        <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-emerald-400"></div>Nguyễn Mai Phương</li>
                        <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-emerald-400"></div>Phùng Thị Ngọc</li>
                      </ul>
                   </div>
                </div>

                {/* Branch Middle: Team Nhan Su */}
                <div className="flex flex-col items-center relative pt-32">
                   <div className="absolute top-0 left-1/2 w-0.5 h-32 bg-gray-300 -translate-x-1/2"></div>
                   
                   <Node title="Team Nhân sự" name="(2 Nhân sự)" />
                   
                   <div className="w-0.5 h-8 bg-gray-300"></div>
                   <div className="bg-white p-4 rounded-xl border-l-4 border-emerald-500 shadow-md w-56 space-y-2 relative z-10 hover:shadow-lg transition-shadow">
                      <p className="uppercase font-bold text-xs text-emerald-800 tracking-wide mb-2 border-b border-gray-100 pb-2">Chuyên viên Nhân sự</p>
                      <ul className="text-sm text-gray-700 space-y-1">
                        <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-emerald-400"></div>Mai Thị Trang</li>
                        <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-emerald-400"></div>Lê D. Khánh Linh</li>
                      </ul>
                   </div>
                    <div className="flex gap-2 mt-4">
                         <div className="bg-gray-100 px-3 py-1.5 rounded-lg text-[10px] font-bold text-gray-600 border border-gray-200">HCNS SMN (3)</div>
                         <div className="bg-gray-100 px-3 py-1.5 rounded-lg text-[10px] font-bold text-gray-600 border border-gray-200">NV HCNS SMT (1)</div>
                    </div>
                </div>

                {/* Branch Right: Truong BP Hanh Chinh */}
                <div className="flex flex-col items-center relative pt-12">
                    <div className="absolute top-0 left-1/2 w-0.5 h-12 bg-gray-300 -translate-x-1/2"></div>
                    
                    <div className="bg-gradient-to-b from-orange-50 to-white border border-orange-200 p-5 rounded-2xl text-center shadow-lg w-64 relative z-10 group hover:-translate-y-1 transition-transform duration-300">
                        <div className="absolute top-0 left-0 w-full h-1 bg-orange-400 rounded-t-2xl"></div>
                        <h3 className="font-bold text-orange-800 uppercase text-xs tracking-wider mb-1">Trưởng BP Hành chính</h3>
                        <p className="font-bold text-gray-900 text-lg">Ms. Nguyễn T. Ánh Linh</p>
                        <div className="inline-block bg-orange-100 px-2 py-0.5 rounded text-orange-800 text-xs font-bold mt-2">Ext: 170</div>
                    </div>

                    {/* Hanh Chinh Sub-tree */}
                    <div className="relative mt-8 pl-8 border-l-2 border-gray-200 space-y-5">
                        <div className="flex items-center gap-4 group">
                             <div className="w-6 h-0.5 bg-gray-200 group-hover:bg-blue-300 transition-colors"></div>
                             <div className="bg-white p-3 rounded-xl border border-blue-100 shadow-sm text-xs w-60 hover:shadow-md hover:border-blue-300 transition-all cursor-default">
                                <span className="font-bold text-blue-700 uppercase block mb-1.5 tracking-wide">CV Hành chính</span>
                                <div className="text-gray-600 space-y-1">
                                  <p>• Phạm T. Thu Mỵ</p>
                                  <p>• Nguyễn Thanh Huyền</p>
                                </div>
                             </div>
                        </div>
                        <div className="flex items-center gap-4 group">
                             <div className="w-6 h-0.5 bg-gray-200 group-hover:bg-blue-300 transition-colors"></div>
                             <div className="bg-white p-3 rounded-xl border border-blue-100 shadow-sm text-xs w-60 hover:shadow-md hover:border-blue-300 transition-all cursor-default">
                                <span className="font-bold text-blue-700 uppercase block mb-1.5 tracking-wide">NV Lễ tân</span>
                                <div className="text-gray-600">Ms. Nguyễn T. Hoa</div>
                             </div>
                        </div>
                         <div className="flex items-center gap-4 group">
                             <div className="w-6 h-0.5 bg-gray-200 group-hover:bg-gray-300 transition-colors"></div>
                             <div className="bg-gray-50 p-3 rounded-xl border border-gray-200 text-xs w-60 text-gray-600 font-semibold flex justify-between items-center group-hover:bg-gray-100 transition-colors">
                                <span>NV Lái xe</span>
                                <span className="bg-gray-200 px-2 py-0.5 rounded-full text-[10px]">7 nhân sự</span>
                             </div>
                        </div>
                        <div className="flex items-center gap-4 group">
                             <div className="w-6 h-0.5 bg-gray-200 group-hover:bg-gray-300 transition-colors"></div>
                             <div className="bg-gray-50 p-3 rounded-xl border border-gray-200 text-xs w-60 text-gray-600 font-semibold flex justify-between items-center group-hover:bg-gray-100 transition-colors">
                                <span>NV Bếp ăn</span>
                                <span className="bg-gray-200 px-2 py-0.5 rounded-full text-[10px]">3 nhân sự</span>
                             </div>
                        </div>
                         <div className="flex items-center gap-4 group">
                             <div className="w-6 h-0.5 bg-gray-200 group-hover:bg-gray-300 transition-colors"></div>
                             <div className="bg-gray-50 p-3 rounded-xl border border-gray-200 text-xs w-60 text-gray-600 font-semibold flex justify-between items-center group-hover:bg-gray-100 transition-colors">
                                <span>NV Tạp vụ</span>
                                <span className="bg-gray-200 px-2 py-0.5 rounded-full text-[10px]">1 nhân sự</span>
                             </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>

      </div>
    </div>
  );
};