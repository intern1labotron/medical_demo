import { useEffect, useState } from 'react';
import axios from 'axios';

// ประกาศหน้าตาของข้อมูล (Type) ให้ TypeScript รู้จัก
interface Equipment {
  id: number;
  name: string;
  status: string;
}

// ใช้ URL นี้ให้เหมือนกันทั้งไฟล์
const API_URL = 'http://localhost:8080/equipments';

function App() {
  // กำหนด Type เป็น Equipment[] (Array ของ Equipment)
  const [items, setItems] = useState<Equipment[]>([]);
  const [name, setName] = useState("");

  const fetchItems = () => {
    axios.get(API_URL)
      .then(res => setItems(res.data))
      .catch(err => console.error(err));
  };

  const addItem = () => {
    if (!name) return; // ถ้าไม่ได้กรอกชื่อ ห้ามกด
    axios.post(API_URL, { name })
      .then(() => {
        setName("");
        fetchItems();
      })
      .catch(err => console.error(err));
  };

  useEffect(() => {
    fetchItems();
  }, []);

  return (
    <div style={{ padding: 20, fontFamily: 'sans-serif' }}>
      <h2>🏥 ระบบยืมเครื่องมือแพทย์</h2>
      
      <div style={{ marginBottom: 20 }}>
        <input 
          value={name} 
          onChange={e => setName(e.target.value)} 
          placeholder="ชื่ออุปกรณ์" 
          style={{ padding: 5, marginRight: 5 }}
        />
        <button onClick={addItem} style={{ padding: 5 }}>เพิ่ม</button>
      </div>

      <ul style={{ lineHeight: '1.6' }}>
        {items.map((item) => (
          <li key={item.id}>
             <strong>{item.name}</strong> - <span style={{color: 'green'}}>{item.status}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;