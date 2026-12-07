<template>
<div v-if="showModal">
  <div class="modal">
    <div class="modal-content">
      <div class="content flex flex-col">
        <div class="content-header flex flex-row justify-center">
          <div class="">
            <span class="analyzed-title-font"> Result of {{ selectedFile }}</span><br/>
            <span class="analyzed-title-font"> With last history data: <i>{{ lastHistoryDate }}</i></span>
          </div>
        </div>
        <div class="content-body flex flex-col justify-between">
          <div class="result-analytic flex flex-row justify-center">
            <div class="border-glasses mx-5 p-10 justify-center flex flex-col">
              <p class="text-slate-300 p-2 text-xl"> The table of forecasted data </p>
              <div class="py-3 h-56 justify-center">
                <table class="table-property table">
                  <thead>
                    <tr>
                      <th>Date</th>
                      <th>Data</th>
                    </tr>
                  </thead>
                  <tbody class="table-property">
                    <tr v-for="data in makeDataTidy()" :key="data">
                      <td class="table-property">{{ data.date }}</td>
                      <td class="table-property"> {{ data.data }}</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
          <div class="result-attribute flex flex-row justify-center p-5">
            <div class="border-glasses mini-content range ">
              <h3>ERROR</h3>
              <h3>{{modelError}}%</h3>
            </div>
          </div>
          <div class="content-footer">
            <button class="button-input-file" @click="closeModal()">Close</button>
            <button class="button-input-file">Download</button>
        </div>
        </div>
        
      </div>
    </div>
  </div>
</div>
</template>
<script>

// import LineChart from './LineChart.vue';


export default {

  components: {
    // LineChart
  },

  methods: {
    closeModal () {
      this.$emit('closeModal')
    },

    makeDataTidy () {
      let forecastedData = []
      for( var x = 0; x < this.rawForecastedDataValue.length; x++){
        forecastedData.push({
          date: this.rawForecastedDataLabel[x],
          data: this.rawForecastedDataValue[x]
        });
    }
    return forecastedData
    }
  },

  props: {
    showModal: {
      type: Boolean,
      required: true,
    },
    rawHistoryDatalabel: Array,
    rawHistoryDataValue: Array,
    rawForecastedDataValue: Array,
    rawForecastedDataLabel: Array,
    selectedFile: String,
    lastHistoryDate: String,
    modelError: String
  }


  }
</script>

<style scoped>

.table-property {
  @apply text-white text-xl;
  @apply text-balance table-auto border-collapse border border-slate-100;
  @apply p-2;
  @apply overflow-auto;
}

.content-footer {
  @apply relative;
  @apply flex flex-row justify-end;

}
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
    @apply  shadow-lg text-opacity-100 border-slate-400 hover:border-slate-50/20 border bg-slate-400 hover:shadow-sm hover:shadow-slate-600 hover:bg-slate-300/20 text-xs  py-1 px-1 rounded m-1;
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
  @apply bg-gradient-to-br from-teal-950 to-blue-950;;
  @apply rounded-xl border border-slate-400;
  box-shadow: 0px 0px 10px rgba(0, 0, 0, 0.1);
  @apply h-auto w-auto mx-32;
  @apply shadow-xl;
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
  @apply p-1;
}

.mini-content {
  @apply bg-slate-600/30;
  @apply px-10 py-3 m-3
}

.border-glasses {
  @apply rounded-xl border border-slate-400;
}

.table {
  @apply justify-center;
  height:210px; 
  overflow-y:scroll; 
  display:block
}
</style>