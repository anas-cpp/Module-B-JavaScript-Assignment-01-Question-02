// Mobile Data with Specifications
const mobiles = {

    Samsung: {
        "Galaxy S21": {
            ram: "8GB",
            storage: "128GB",
            battery: "4000 mAh",
            camera: "64MP Triple Camera",
            display: "6.2 inch AMOLED",
            chipset: "Exynos 2100",
            price: "$799"
        },
        "Galaxy A32": {
            ram: "6GB",
            storage: "128GB",
            battery: "5000 mAh",
            camera: "64MP Quad Camera",
            display: "6.4 inch Super AMOLED",
            chipset: "Helio G80",
            price: "$250"
        },
        "Galaxy S23 Ultra": {
            ram: "12GB",
            storage: "256GB",
            battery: "5000 mAh",
            camera: "200MP Quad Camera",
            display: "6.8 inch Dynamic AMOLED",
            chipset: "Snapdragon 8 Gen 2",
            price: "$1199"
        }
    },

    Apple: {
        "iPhone 12": {
            ram: "4GB",
            storage: "128GB",
            battery: "2815 mAh",
            camera: "12MP Dual Camera",
            display: "6.1 inch OLED",
            chipset: "A14 Bionic",
            price: "$699"
        },
        "iPhone 14 Pro": {
            ram: "6GB",
            storage: "256GB",
            battery: "3200 mAh",
            camera: "48MP Triple Camera",
            display: "6.1 inch LTPO OLED",
            chipset: "A16 Bionic",
            price: "$999"
        },
        "iPhone 15 Pro Max": {
            ram: "8GB",
            storage: "256GB",
            battery: "4441 mAh",
            camera: "48MP Triple Camera + Periscope",
            display: "6.7 inch LTPO OLED",
            chipset: "A17 Pro",
            price: "$1199"
        }
    },

    Xiaomi: {
        "Redmi Note 10": {
            ram: "4GB",
            storage: "64GB",
            battery: "5000 mAh",
            camera: "48MP Quad Camera",
            display: "6.43 inch AMOLED",
            chipset: "Snapdragon 678",
            price: "$199"
        },
        "Poco X3": {
            ram: "6GB",
            storage: "128GB",
            battery: "6000 mAh",
            camera: "64MP Quad Camera",
            display: "6.67 inch 120Hz LCD",
            chipset: "Snapdragon 732G",
            price: "$229"
        },
        "Xiaomi 13 Pro": {
            ram: "12GB",
            storage: "256GB",
            battery: "4820 mAh",
            camera: "50MP Triple Camera (Leica)",
            display: "6.73 inch AMOLED 120Hz",
            chipset: "Snapdragon 8 Gen 2",
            price: "$899"
        }
    },

    Oppo: {
        "Oppo F19 Pro": {
            ram: "8GB",
            storage: "128GB",
            battery: "4310 mAh",
            camera: "48MP Quad Camera",
            display: "6.43 inch AMOLED",
            chipset: "Helio P95",
            price: "$269"
        },
        "Oppo Reno 8": {
            ram: "8GB",
            storage: "256GB",
            battery: "4500 mAh",
            camera: "50MP Triple Camera",
            display: "6.4 inch AMOLED 90Hz",
            chipset: "Dimensity 1300",
            price: "$399"
        }
    },

    Vivo: {
        "Vivo V21": {
            ram: "8GB",
            storage: "128GB",
            battery: "4000 mAh",
            camera: "64MP Triple Camera",
            display: "6.44 inch AMOLED 90Hz",
            chipset: "Dimensity 800U",
            price: "$349"
        },
        "Vivo X80": {
            ram: "12GB",
            storage: "256GB",
            battery: "4500 mAh",
            camera: "50MP Triple ZEISS",
            display: "6.78 inch AMOLED 120Hz",
            chipset: "Dimensity 9000",
            price: "$799"
        }
    },

    Realme: {
        "Realme 9 Pro+": {
            ram: "8GB",
            storage: "256GB",
            battery: "4500 mAh",
            camera: "50MP Sony IMX766",
            display: "6.4 inch AMOLED 90Hz",
            chipset: "Dimensity 920",
            price: "$329"
        },
        "Realme GT Neo 3": {
            ram: "12GB",
            storage: "256GB",
            battery: "5000 mAh",
            camera: "50MP Triple Camera",
            display: "6.7 inch AMOLED 120Hz",
            chipset: "Dimensity 8100",
            price: "$499"
        }
    }
};


// Dropdown Elements
let brandSelect = document.getElementById("brandSelect");
let modelSelect = document.getElementById("modelSelect");
let resultBox = document.getElementById("result");


// Load Brands
for (let brand in mobiles) {
    let option = document.createElement("option");
    option.value = brand;
    option.textContent = brand;
    brandSelect.appendChild(option);
}


// Load Models When Brand Selected
brandSelect.addEventListener("change", () => {
    modelSelect.innerHTML = '<option value="">-- Choose Model --</option>';
    let brand = brandSelect.value;

    if (brand) {
        for (let model in mobiles[brand]) {
            let option = document.createElement("option");
            option.value = model;
            option.textContent = model;
            modelSelect.appendChild(option);
        }
    }
});


// Search Button
document.getElementById("searchBtn").addEventListener("click", () => {
    let brand = brandSelect.value;
    let model = modelSelect.value;

    if (!brand || !model) {
        resultBox.style.display = "block";
        resultBox.innerHTML = "⚠ Please select BOTH brand and model.";
        return;
    }

    let specs = mobiles[brand][model];

    resultBox.style.display = "block";
    resultBox.innerHTML = `
        <h3>${brand} - ${model}</h3>
        <p><b>RAM:</b> ${specs.ram}</p>
        <p><b>Storage:</b> ${specs.storage}</p>
        <p><b>Battery:</b> ${specs.battery}</p>
        <p><b>Camera:</b> ${specs.camera}</p>
        <p><b>Display:</b> ${specs.display}</p>
        <p><b>Chipset:</b> ${specs.chipset}</p>
        <p><b>Price:</b> ${specs.price}</p>
    `;
});
