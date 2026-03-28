import React, { useState, useEffect } from "react";
import Card from "../cards/Cards";
import Navbar from "../navbar/Navbar";
import { Users, ShoppingBag, DollarSign, BarChart3 } from "lucide-react"; 
import Filter from "../filter/Filter";
import Table from "../table/Table";
import Skeleton from "../skeleton/Skeleton"; 

function Home() {
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [users, setUsers] = useState([]);

  useEffect(() => {
    const timer = setTimeout(() => {
      setUsers([
        { id: 1, name: "Mohamed Ali", email: "mohamed@test.com", status: "Active" },
        { id: 2, name: "Ahmed Hassan", email: "ahmed@dev.com", status: "Pending" },
        { id: 3, name: "Sara Ibrahim", email: "sara@web.com", status: "Active" },
        { id: 4, name: "Laila Zaki", email: "laila@mail.com", status: "Active" },
        { id: 5, name: "Omar Farouk", email: "omar@pro.com", status: "Pending" },
      ]);
      setLoading(false);
    }, 2000); 
    return () => clearTimeout(timer);
  }, []);

  const filteredUsers = users.filter((user) =>
    user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gray-50 pb-10">
      <Navbar />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-10"> 
        
        {/* Cards Section */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
          <Card title="Total Users" value="1,250" icon={Users} colorClass="bg-blue-50 text-blue-600" />
          <Card title="Total Orders" value="452" icon={ShoppingBag} colorClass="bg-orange-50 text-orange-600" />
          <Card title="Total Sales" value="$12,400" icon={DollarSign} colorClass="bg-green-50 text-green-600" />
          <Card title="Revenue" value="$8,200" icon={BarChart3} colorClass="bg-purple-50 text-purple-600" />
        </div>

        <Filter searchTerm={searchTerm} setSearchTerm={setSearchTerm} />

        {/* Table or Skeleton Section */}
        {loading ? (
          <Skeleton /> 
        ) : (
          <Table data={filteredUsers} />
        )}
      </div>
    </div>
  );
}

export default Home;