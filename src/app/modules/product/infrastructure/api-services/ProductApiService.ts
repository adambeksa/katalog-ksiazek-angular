import { HttpClient } from "@angular/common/http";
import { Injectable, inject } from "@angular/core";
import { firstValueFrom } from "rxjs";
import { Product } from "../../domain/Product";
import type { IProductDto } from "../interfaces/IProductDto.interface";
import type { IProductListDto } from "../interfaces/IProductListDto.interface";
import { mapListToProduct } from "../adapters/ProductListAdapter";
import { mapDetailToProduct } from "../adapters/ProductDetailAdapter";
import {
  extractLicenseData,
  type LicenseData,
} from "../utils/productAdapterUtils";

const API_URL = "https://wolnelektury.pl/api";

// Pliki XML Wolnych Lektur nie mają nagłówków CORS, więc w przeglądarce
// pobieramy je przez proxy z tej samej domeny (endpoint /wl-xml w src/server.ts)
const WL_XML_URL = "https://wolnelektury.pl/media/book/xml/";
const XML_PROXY_PATH = "/wl-xml/";

@Injectable({ providedIn: "root" })
export class ProductApiService {
  private http = inject(HttpClient);

  async getAll(): Promise<Product[]> {
    try {
      const data = await firstValueFrom(
        this.http.get<IProductListDto[]>(`${API_URL}/books`),
      );
      return data.map((item: IProductListDto) => mapListToProduct(item));
    } catch (error) {
      console.error("Error fetching products:", error);
      return [];
    }
  }

  async getById(id: string): Promise<Product | null> {
    try {
      const data = await firstValueFrom(
        this.http.get<IProductDto>(`${API_URL}/books/${id}`),
      );
      const licenseData = await this.getLicenseData(data.xml);
      return mapDetailToProduct(data, licenseData);
    } catch (error) {
      console.error(`Error fetching product ${id}:`, error);
      return null;
    }
  }

  // Pobiera tylko początek pliku XML - nagłówek z licencją mieści się w kilku KB
  private async getLicenseData(xmlUrl?: string): Promise<LicenseData | undefined> {
    if (!xmlUrl) return undefined;

    try {
      const xml = await firstValueFrom(
        this.http.get(xmlUrl.replace(WL_XML_URL, XML_PROXY_PATH), {
          headers: { Range: "bytes=0-16383" },
          responseType: "text",
        }),
      );
      return extractLicenseData(xml);
    } catch (error) {
      console.error(`Error fetching license from ${xmlUrl}:`, error);
      return undefined;
    }
  }
}
