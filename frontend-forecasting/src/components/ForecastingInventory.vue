<template>
  <ModalForecasting @close-modal="showModal= false" 
    :showModal="showModal"
    :selectedFile="selectedFile"
    :rawHistoryDatalabel="rawHistoryDatalabel"
    :rawHistoryDataValue="rawForecastedDataValue"
    :rawForecastedDataValue="rawForecastedDataValue"
    :rawForecastedDataLabel="rawForecastedDataLabel"
    :lastHistoryDate="lastHistoryDate"
    :modelError="modelError">
  </ModalForecasting>
    <div class="flex flex-row justify-center">
    <div id="forecastinginvetory" class="flex flex-col">
        <div class="flex flex-col">
        <div class="judul-1">
            <h1> Inventory Forecasting </h1>
        </div>
        <div class="judul-2">
            <h1> PT XYZ </h1>
        </div>
        </div>
        <div class="flex flex-row justify-center">
            <div class="relative">
            </div>
            <div class="container-content">
                <div class="container-input-file">
                <div class="container-text text-information">
                    <span class="font-configuration"> 90 day forecasting </span>
                </div>
                <div class="functional-button flex flex-col">
                      <input type="file" @change="handleFileChange" class="button-input-file" id="myab" />
                      <input type="button" @click="uploadFiles()" class="button-input-file" value="Forecast"/>
                    <div>
                    </div>
                </div>
                </div>
            </div>
        </div>
        <div class="h-auto p-20 m-20">
        </div>
</div>
</div>

</template>

<script>
import axios from 'axios';
import ModalForecasting from './ModalForecasting.vue';


export default {
  components: {
    ModalForecasting,
  },

  data() {
    return {
      showModal: false,
      selectedFile: null,
      formData: null,
      rawHistoryDatalabel: null,
      rawHistoryDataValue: null,
      rawForecastedDataValue: null,
      rawForecastedDataLabel: null
    };
  },

  methods: {
    openModal() {
      this.showModal = true,
      console.log(this.showModal)
    },
    closeModal() {
      this.showModal = false
    },
    handleFileChange(event) {
      const file = event.target.files[0];
      this.selectedFile = file.name;
      this.formData = new FormData();
      this.formData.append('file', file);

    },
    async uploadFiles() {
      try {
        const response = await axios.post('http://localhost:5000/predict', this.formData, {
          headers: {
            'Content-Type': 'multipart/form-data'
          },
          onUploadProgress: (progressEvent) => {
            const percentCompleted = Math.round((progressEvent.loaded * 100) / progressEvent.total);
            console.log(`Upload progress: ${percentCompleted}%`);
          }
        });

        this.rawHistoryDatalabel = response.data.data.history.Date;
        this.rawHistoryDataValue = response.data.data.history.Quantity;
        this.rawForecastedDataValue = response.data.data.forecast.predicted_mean;
        this.rawForecastedDataLabel = response.data.data.forecast.index;
        this.lastHistoryDate = response.data.data.last_data_historical;
        this.modelError = response.data.data.error;

        console.log('File uploaded successfully:', response.data);
        // Handle successful upload (e.g., display success message)
      } catch (error) {
        console.error('Upload failed:', error);
        // Handle upload errors (e.g., display error message)
      }

      this.openModal()
    }
  }
};
</script>
<style scoped>
h1 {
    @apply font-sans text-cyan-50 text-5xl;
    font-family: Helvetica;
}
.container-content {
    @apply p-4 my-10 mx-52 border shadow-xl shadow-teal-950  text-slate-300 border-slate-400  hover:shadow-2xl  rounded-xl opacity-100;
    background: rgba(100,116,139,0.1);
    @apply hover:bg-gradient-to-tl hover:from-slate-100/10 hover:bg-slate-600/10 hover:border-slate-300 hover:shadow-teal-950  hover:text-white;
}

.container-input-file{
    @apply p-10 h-96 w-96 relative;

}

.button-input-file {
    @apply  shadow-md text-opacity-100 border-slate-400 hover:border-slate-50/20 border bg-slate-400 hover:shadow-sm hover:shadow-slate-600 hover:bg-slate-300/20 text-xs  py-1 px-1 rounded m-1;
    @apply  text-white hover:text-white;
    background: rgba(203, 213, 225, 0.3)
    
}

.container-text {
    @apply border-separate m-5;
}

.font-configuration {
    @apply text-xl;
}
.functional-button {
    @apply absolute bottom-0 right-0;
}
.judul-1 {
    @apply m-5; 
}
.judul-2 {
    @apply m-5;
}

h3 {
  @apply text-slate-300;
}

/* Modal.css */
.modal {
  display: flex;
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  justify-content: center;
  align-items: center;
  background-color: rgba(0, 0, 0, 0.4);
  z-index: 100; /* Ensure modal is on top of other elements */
  
}

.modal-content {
  @apply bg-slate-950/60;
  @apply rounded-xl border border-slate-400;
  box-shadow: 0px 0px 10px rgba(0, 0, 0, 0.1);
  @apply h-auto w-auto mx-32;
  @apply shadow-xl shadow-slate-700;
}

.modal-backdrop {
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
}

.content {
  @apply p-10 mx-10 mb-10;
}

.content-header {
  @apply mx-10;
}

.content-body {
  @apply m-5;
  @apply h-96;
}
.analyzed-title-font {
  @apply text-white text-lg;


}

.result-analytic {
  @apply p-5;
}

.mini-content {
  @apply bg-slate-600/30;
  @apply px-10 py-3 m-3
}

.border-glasses {
  @apply rounded-xl border border-slate-400;
}
</style>