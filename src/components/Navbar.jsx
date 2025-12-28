import { appleImg, searchImg, bagImg } from "../utils";
import { navLists } from "../constants";

const Navbar = () => {
  return (
    <header className="w-full py-5 sm:px-10 px-5 flex justify-between items-center">
      <nav className="flex w-full screen-max-width">
        <img src={appleImg} alt="Apple" width={14} height={18} />

        <div className="flex flex-1 justify-center max-sm:hidden">
          {/* 
          map() là một hàm có sẵn của JavaScript dùng để lặp qua từng phần tử trong mảng.
              Cú pháp: array.map((phần_tử, chỉ_số) => { ... })
              → Nó sẽ tạo ra và trả về một mảng mới sau khi thực hiện hàm bên trong.
      
               Ở đây ta có một mảng gồm 3 phần tử chuỗi 
                  {['Phones', 'Macbooks', 'Tablets'].map((nav, i) => ( 
                    <div key={nav}>
                      {nav}
                    </div>
                  ))}
       
                    Với mỗi phần tử trong mảng:
                      - nav là giá trị của phần tử hiện tại (ví dụ: "Phones")
                      - i là chỉ số (index) của phần tử (0, 1, 2)
                      Mỗi lần lặp sẽ tạo ra một thẻ <div> mới hiển thị giá trị nav. 
        */}
          {navLists.map((nav) => (
            <div key={nav} className="px-5 text-sm cursor=pointer text-gray hover:text-white transition-all">
              {nav}
            </div>
          ))}
        </div>

        <div className="flex items-baseline gap-7 max-sm:justify-end max-sm:flex-1">
          <img src={searchImg} alt="search" width={18} height={18} />
          <img src={bagImg} alt="bag" width={18} height={18} />
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
